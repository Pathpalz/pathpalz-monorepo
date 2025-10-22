<?php

namespace App\Services;

use App\Models\PaymentTransaction;
use App\Models\Refund;
use App\Services\Payment_Integration\PaystackService;
use App\Services\Payment_Integration\StripeService;
use Illuminate\Contracts\Pagination\LengthAwarePaginator;
use Illuminate\Support\Carbon;
use Illuminate\Support\Facades\DB;
use Exception;
use Illuminate\Support\Facades\Log;
use Illuminate\Support\Str;
use Throwable;

class RefundService
{
    protected PaystackService $paystackService;
    protected StripeService $stripeService;

    public function __construct(PaystackService $paystackService, StripeService $stripeService)
    {
        $this->paystackService = $paystackService;
        $this->stripeService = $stripeService;
    }

    public function getRefunds(array $filterData): LengthAwarePaginator
    {
        $perPage = $filterData['per_page'] ?? 15;

        $query = Refund::query();
        if (isset($filterData['start_date']) && isset($filterData['end_date'])) {
            $start_date = Carbon::parse($filterData['start_date'])->startOfDay();
            $end_date = Carbon::parse($filterData['end_date'])->endOfDay();
            $query->whereBetween('created_at', [$start_date, $end_date]);
        }

        if (isset($filterData['status'])) {
            $query->where('status', $filterData['status']);
        }

        return $query->select('slug', 'payment_transaction_id', 'refund_ref',
            'amount', 'status', 'reason', 'initiated_by_user_id')
            ->paginate($perPage);
    }

    public function findByUuid(string $slug): object|null
    {
        return Refund::query()
            ->where('slug', $slug)
            ->with([
                'paymentTransaction',
                'initiatedBy'
            ])
            ->first();
    }

    /**
     * Initiates a refund for a given payment transaction.
     *
     * @param PaymentTransaction $transaction
     * @param float $amount
     * @param string $reason
     * @param int $adminUserId
     * @return Refund
     * @throws Exception
     */
    public function initiateRefund(PaymentTransaction $transaction, float $amount, string $reason, int $adminUserId): Refund
    {
        $maxRefundableAmount = $transaction->amount_paid - $transaction->refunded_amount;
        if ($amount <= 0 || $amount > $maxRefundableAmount) {
            throw new Exception("Invalid refund amount. Amount must be positive and not exceed the remaining refundable amount ({$maxRefundableAmount}).");
        }

        DB::beginTransaction();

        try {
            $refund = [
                'slug' => Str::uuid(),
                'payment_transaction_id' => $transaction->id,
                'amount' => $amount,
                'status' => 'pending',
                'reason' => $reason,
                'initiated_by_user_id' => $adminUserId,
                'gateway_response' => null,
            ];

            switch (strtolower($transaction->paymentGatewayOption->name)) {
                case 'paystack':
                    $gatewayResponse = $this->paystackService->initiateRefund($transaction->transaction_ref, $amount,
                        $transaction->currency, $reason);
                    $refund['refund_ref'] = $gatewayResponse['data']['id'] ?? null;
                    break;
                case 'stripe':
                    $gatewayResponse = $this->stripeService->initiateRefund($transaction->payment_ref, $amount,
                        $transaction->currency, $reason);
                    $refund['refund_ref'] = $gatewayResponse->id;
                    break;
                default:
                    throw new Exception("Unsupported payment platform: {$transaction->paymentGatewayOption->name}");
            }

            $refund['gateway_response'] = $gatewayResponse;
            if (isset($gatewayResponse['data']['status']) && $gatewayResponse['data']['status'] === 'success') {
                $refund['status'] = 'successful';
                $transaction->increment('refunded_amount', $amount);
            }

            $refund = Refund::create($refund);

            DB::commit();

            return $refund;

        } catch (Throwable $e) {
            DB::rollBack();
            Log::error("Refund initiation failed: " . $e->getMessage(), [
                'transaction_id' => $transaction->id,
                'amount' => $amount,
                'reason' => $reason,
                'error_trace' => $e->getTraceAsString(),
            ]);
            throw new Exception("Refund initiation failed: " . $e->getMessage());
        }
    }

    /**
     * Handles webhook notifications for refund status updates.
     *
     * @param string $platform The payment platform (paystack, stripe).
     * @param string $payload The webhook payload.
     * @param array $headers The request headers (for signature verification).
     * @throws Throwable
     */
    public function handleRefundWebhook(string $platform, string $payload, array $headers): void
    {
        switch ($platform) {
            case 'paystack':
                $signature = $headers['x-paystack-signature'][0] ?? '';
                if (!$this->paystackService->verifyWebhookSignature($payload, $signature)) {
                    throw new Exception("Invalid Paystack webhook signature.");
                }
                $event = json_decode($payload, true);
                $this->processPaystackRefundWebhook($event);
                break;
            case 'stripe':
                $signature = $headers['stripe-signature'][0] ?? '';
                $webhookSecret = config('services.stripe.webhook_secret');
                if (!$this->stripeService->verifyWebhookSignature($payload, $signature, $webhookSecret)) {
                    throw new Exception("Invalid Stripe webhook signature.");
                }
                $event = json_decode($payload, true);
                $this->processStripeRefundWebhook($event);
                break;
            default:
                throw new Exception("Unsupported webhook platform: {$platform}");
        }
    }

    /**
     * @throws Throwable
     */
    protected function processPaystackRefundWebhook(array $event): void
    {
        $eventData = $event['data'] ?? null;
        if (!$eventData) {
            Log::warning("Paystack webhook received with no data.", ['event' => $event]);
            return;
        }

        $paystackTransactionReference = $eventData['reference'] ?? null;
        $paystackRefundId = $eventData['id'] ?? null;

        if (!$paystackTransactionReference && !$paystackRefundId) {
            Log::warning("Paystack webhook received without sufficient refund identification.", ['event' => $event]);
            return;
        }

        $refund = Refund::where('refund_ref', $paystackRefundId)
            ->orWhereHas('paymentTransaction', function ($query) use ($paystackTransactionReference) {
                $query->where('transaction_ref', $paystackTransactionReference);
            })
            ->first();

        if (!$refund) {
            Log::warning("Paystack refund webhook received for unknown refund.", ['event' => $event]);
            return;
        }

        DB::beginTransaction();
        try {
            if ($event['event'] === 'charge.refund.success' || (isset($eventData['status']) && $eventData['status'] === 'reversed')) {
                $refund->status = 'successful';
            } elseif ($event['event'] === 'charge.refund.failed') {
                $refund->status = 'failed';
            } else {
                Log::info("Unhandled Paystack event type for refund.", ['event' => $event]);
                DB::rollBack();
                return;
            }

            $refund->gateway_response = array_merge($refund->gateway_response ?? [], $event);
            $refund->save();

            DB::commit();
        } catch (Throwable $e) {
            DB::rollBack();
            Log::error("Error processing Paystack refund webhook: " . $e->getMessage(), [
                'refund_id' => $refund->id,
                'event' => $event,
            ]);
            throw $e;
        }
    }

    /**
     * @throws Throwable
     */
    protected function processStripeRefundWebhook(array $event): void
    {
        $eventType = $event['type'];
        $data = $event['data']['object'] ?? null;

        if (!$data || !isset($data['id'])) {
            Log::warning("Stripe webhook received with no data or ID.", ['event' => $event]);
            return;
        }

        $stripeRefundId = $data['id'];

        $refund = Refund::where('refund_ref', $stripeRefundId)->first();

        if (!$refund) {
            Log::warning("Stripe refund webhook received for unknown refund.", ['stripe_refund_id' => $stripeRefundId, 'event' => $event]);
            return;
        }

        DB::beginTransaction();
        try {
            if ($eventType === 'charge.refund.updated' && $data['status'] === 'succeeded') {
                $refund->status = 'successful';
                if ($refund->getOriginal('status') !== 'successful') {
                    $refund->paymentTransaction->increment('refunded_amount', $refund->amount);
                }
            } elseif ($eventType === 'charge.refund.updated' && $data['status'] === 'failed') {
                $refund->status = 'failed';
            } else {
                Log::info("Unhandled Stripe event type for refund.", ['event' => $event]);
                DB::rollBack();
                return;
            }

            $refund->gateway_response = array_merge($refund->gateway_response ?? [], $event);
            $refund->save();

            DB::commit();
        } catch (Throwable $e) {
            DB::rollBack();
            Log::error("Error processing Stripe refund webhook: " . $e->getMessage(), [
                'refund_id' => $refund->id,
                'event' => $event,
            ]);
            throw $e;
        }
    }
}
