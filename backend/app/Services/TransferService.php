<?php

namespace App\Services;

use App\Models\Bank;
use App\Models\Transfer;
use App\Services\Payment_Integration\PaystackService;
use App\Services\Payment_Integration\StripeService;
use Illuminate\Contracts\Pagination\LengthAwarePaginator;
use Illuminate\Support\Carbon;
use Illuminate\Support\Facades\DB;
use Illuminate\Support\Facades\Log;
use Illuminate\Support\Str;
use Exception;
use Throwable;

class TransferService
{
    protected PaystackService $paystackService;
    protected StripeService $stripeService;

    public function __construct(PaystackService $paystackService, StripeService $stripeService)
    {
        $this->paystackService = $paystackService;
        $this->stripeService = $stripeService;
    }

    /**
     * Initiates a single bank transfer.
     *
     * @param array $data Transfer details including recipient info, amount, currency, notes.
     * @param int $adminUserId
     * @return Transfer The newly created Transfer model.
     * @throws Exception If transfer initiation fails or a platform is unsupported.
     */
    public function initiateBankTransfer(array $data, int $adminUserId): Transfer
    {
        $requiredFields = [
            'recipient_name', 'account_number', 'bank_code', 'bank_name',
            'amount', 'currency', 'notes', 'payment_platform'
        ];

        foreach ($requiredFields as $field) {
            if (!isset($data[$field]) || empty($data[$field])) {
                throw new Exception("Missing required transfer data: {$field}");
            }
        }

        $internalReference = 'TRANSFER_' . Str::uuid();

        DB::beginTransaction();

        try {
            switch ($data['payment_platform']) {
                case 'paystack':
                    $resolvedAccount = $this->paystackService->resolveBankAccount(
                        $data['account_number'],
                        $data['bank_code']
                    );

                    $isNameSimilar = $this->checkNameSimilarity($resolvedAccount['account_name'], $data['recipient_name']);

                    if (!$isNameSimilar) {
                        Log::warning("Paystack resolved account name mismatch.", [
                            'provided_name' => $data['recipient_name'],
                            'resolved_name' => $resolvedAccount['account_name'],
                            'account_number' => $data['account_number'],
                        ]);
                        throw new Exception("Provided recipient name does not match account name.");
                    }

                    $recipient = $this->paystackService->createTransferRecipient(
                        $resolvedAccount['account_name'],
                        $data['account_number'],
                        $data['bank_code'],
                        $data['currency'],
                    );

                    $gatewayResponse = $this->paystackService->initiateTransfer(
                        $recipient['recipient_code'],
                        $data['amount'],
                        $data['notes'],
                        $internalReference
                    );

                    $gatewayTransferId = $gatewayResponse['transfer_code'] ?? null;
                    break;

                case 'stripe':
                    $gatewayResponse = $this->stripeService->initiateTransfer(
                        $data['account_number'],
                        $data['currency'],
                        (float) $data['amount'],
                        $data['bank_name'],
                        $data['notes']
                    );

                    $gatewayTransferId = $gatewayResponse->id;
                    break;

                default:
                    throw new Exception("Unsupported payment platform for transfer: {$data['payment_platform']}");
            }

            if ($data['save_details']) {
                Bank::query()->create([
                    'referenceId' => Str::uuid(),
                    'user_id' => $adminUserId,
                    'account_name' => $data['recipient_name'],
                    'account_number' => $data['account_number'],
                    'bankCode' => $data['bank_code'],
                    'bankName' => $data['bank_name'],
                    'currency' => $data['currency'],
                ]);
            }

            $transfer = Transfer::create([
                'slug' => $internalReference,
                'initiated_by_user_id' => $adminUserId,
                'recipient_name' => $data['recipient_name'],
                'account_number' => $data['account_number'],
                'bank_code' => $data['bank_code'],
                'bank_name' => $data['bank_name'],
                'amount' => $data['amount'],
                'currency' => $data['currency'],
                'status' => 'pending',
                'notes' => $data['notes'],
                'payment_platform' => $data['payment_platform'],
                'gateway_response' => $gatewayResponse,
                'gateway_transfer_id' => $gatewayTransferId,
            ]);

            if ($data['payment_platform'] === 'paystack' && isset($gatewayResponse['status']) && $gatewayResponse['status'] === 'success') {
                $transfer->status = 'successful';
            } elseif ($data['payment_platform'] === 'stripe' && isset($gatewayResponse->status) && $gatewayResponse->status === 'paid') {
                $transfer->status = 'successful';
            }

            $transfer->save();

            DB::commit();

            return $transfer;

        } catch (Throwable $e) {
            DB::rollBack();
            Log::error("Bank transfer initiation failed: " . $e->getMessage(), [
                'transfer_data' => $data,
                'admin_user_id' => $adminUserId,
                'error_trace' => $e->getTraceAsString(),
            ]);
            throw new Exception("Bank transfer initiation failed: " . $e->getMessage());
        }
    }

    /**
     * Handles webhook notifications for transfer status updates.
     *
     * @param string $platform The payment platform (paystack, stripe).
     * @param string $payload The raw request body.
     * @param array $headers The request headers (for signature verification).
     * @throws Exception|Throwable
     */
    public function handleTransferWebhook(string $platform, string $payload, array $headers): void
    {
        switch ($platform) {
            case 'paystack':
                $signature = $headers['x-paystack-signature'][0] ?? '';
                if (!$this->paystackService->verifyWebhookSignature($payload, $signature)) {
                    throw new Exception("Invalid Paystack webhook signature.");
                }
                $event = json_decode($payload, true);
                $this->processPaystackTransferWebhook($event);
                break;
            case 'stripe':
                $signature = $headers['stripe-signature'][0] ?? '';
                $webhookSecret = config('services.stripe.webhook_secret');
                if (!$this->stripeService->verifyWebhookSignature($payload, $signature, $webhookSecret)) {
                    throw new Exception("Invalid Stripe webhook signature.");
                }
                $event = json_decode($payload, true);
                $this->processStripeTransferWebhook($event);
                break;
            default:
                throw new Exception("Unsupported webhook platform: {$platform}");
        }
    }

    /**
     * Processes a Paystack transfer webhook event.
     *
     * @param array $event Paystack webhook event data.
     * @throws Throwable
     */
    protected function processPaystackTransferWebhook(array $event): void
    {
        $eventData = $event['data'] ?? null;
        if (!$eventData) {
            Log::warning("Paystack webhook received with no data.", ['event' => $event]);
            return;
        }

        $transferCode = $eventData['transfer_code'] ?? null;
        $internalReference = $eventData['reference'] ?? null;

        if (!$transferCode && !$internalReference) {
            Log::warning("Paystack transfer webhook received without sufficient identification.", ['event' => $event]);
            return;
        }

        $transfer = Transfer::where('gateway_transfer_id', $transferCode)
            ->orWhere('slug', $internalReference)
            ->first();

        if (!$transfer) {
            Log::warning("Paystack transfer webhook received for unknown transfer.", ['event' => $event]);
            return;
        }

        DB::beginTransaction();
        try {
            if ($event['event'] === 'transfer.success') {
                $transfer->status = 'successful';
            } elseif ($event['event'] === 'transfer.failed' || $event['event'] === 'transfer.reversed') {
                $transfer->status = 'failed';
            } else {
                Log::info("Unhandled Paystack event type for transfer.", ['event' => $event]);
                DB::rollBack();
                return;
            }

            $transfer->gateway_response = array_merge($transfer->gateway_response ?? [], $event);
            $transfer->save();

            DB::commit();
        } catch (Throwable $e) {
            DB::rollBack();
            Log::error("Error processing Paystack transfer webhook: " . $e->getMessage(), [
                'transfer_id' => $transfer->id,
                'event' => $event,
            ]);
            throw $e;
        }
    }

    /**
     * Processes a Stripe transfer (payout) webhook event.
     *
     * @param array $event Stripe webhook event data.
     * @throws Throwable
     */
    protected function processStripeTransferWebhook(array $event): void
    {
        $eventType = $event['type'];
        $data = $event['data']['object'] ?? null;

        if (!$data || !isset($data['id'])) {
            Log::warning("Stripe webhook received with no data or ID.", ['event' => $event]);
            return;
        }

        $stripePayoutId = $data['id'];

        $transfer = Transfer::where('gateway_transfer_id', $stripePayoutId)->first();

        if (!$transfer) {
            Log::warning("Stripe payout webhook received for unknown transfer.", ['stripe_payout_id' => $stripePayoutId, 'event' => $event]);
            return;
        }

        DB::beginTransaction();
        try {
            if ($eventType === 'payout.paid') {
                $transfer->status = 'successful';
            } elseif ($eventType === 'payout.failed' || $eventType === 'payout.canceled') {
                $transfer->status = 'failed';
            } else {
                Log::info("Unhandled Stripe event type for payout.", ['event' => $event]);
                DB::rollBack();
                return;
            }

            $transfer->gateway_response = array_merge($transfer->gateway_response ?? [], $event);
            $transfer->save();

            DB::commit();

        } catch (Throwable $e) {
            DB::rollBack();
            Log::error("Error processing Stripe payout webhook: " . $e->getMessage(), [
                'transfer_id' => $transfer->id,
                'event' => $event,
            ]);
            throw $e;
        }
    }

    public function getTransfers(array $filterData): LengthAwarePaginator
    {
        $query = Transfer::query();
        $perPage = $filterData['per_page'] ?? 15;

        if (isset($filterData['start_date']) && isset($filterData['end_date'])) {
            $startDate = Carbon::parse($filterData['start_date'])->startOfDay();
            $endDate = Carbon::parse($filterData['end_date'])->endOfDay();
            $query->whereBetween('created_at', [$startDate, $endDate]);
        }

        if (isset($filterData['status'])) {
            $query->where('status', $filterData['status']);
        }

        if (isset($filterData['currency'])) {
            $query->where('currency', $filterData['currency']);
        }

        if (isset($filterData['min_amount'])) {
            $query->where('amount', '>=', $filterData['min_amount']);
        }

        if (isset($filterData['max_amount'])) {
            $query->where('amount', '<=', $filterData['max_amount']);
        }

        if (isset($filterData['business_id'])) {
            $query->where('initiated_by_user_id', $filterData['business_id']);
        }

        return $query->select('slug', 'initiated_by_user_id', 'recipient_name', 'account_number',
            'bank_code', 'bank_name', 'amount', 'currency', 'gateway_transfer_id', 'status')
            ->with(['initiatedBy:id,name'])
            ->orderByDesc('created_at')
            ->paginate($perPage);
    }

    public function findBySlug(string $slug, $userId = null): object
    {
        $query = Transfer::query();
        if ($userId) {
            $query->where('initiated_by_user_id', $userId);
        }
        return $query->where('slug', $slug)
            ->with(['initiatedBy:id,name', 'paymentGatewayOption'])
            ->first();
    }

    public function checkNameSimilarity(string $savedName, string $providedName): bool
    {
        $savedNameLower = strtolower($savedName);
        $providedNameLower = strtolower($providedName);

        $savedWords = preg_split('/\s+/', $savedNameLower, -1, PREG_SPLIT_NO_EMPTY);
        $providedWords = preg_split('/\s+/', $providedNameLower, -1, PREG_SPLIT_NO_EMPTY);

        $savedWordsUnique = array_unique($savedWords);
        $providedWordsUnique = array_unique($providedWords);

        $matchingWordsCount = 0;
        foreach ($savedWordsUnique as $savedWord) {
            if (in_array($savedWord, $providedWordsUnique)) {
                $matchingWordsCount++;
            }
        }

        $totalSavedWords = count($savedWordsUnique);

        // Calculate 40% threshold
        $percentageThreshold = 0.40;
        $minWordsForPercentage = ceil($totalSavedWords * $percentageThreshold);

        $minRequiredMatches = max($minWordsForPercentage, 2);

        return $matchingWordsCount >= $minRequiredMatches;
    }
}
