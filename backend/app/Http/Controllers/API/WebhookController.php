<?php

namespace App\Http\Controllers\API;

use App\Http\Controllers\Controller;
use App\Models\PaymentGatewayOption;
use App\Models\PaymentTransaction;
use App\Providers\OrderPaid;
use App\Services\Payment_Integration\PaymentIntegration;
use App\Traits\PaymentTrait;
use Exception;
use Illuminate\Http\JsonResponse;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Log;
use Illuminate\Support\Str;

class WebhookController extends Controller
{
    use PaymentTrait;

    public function stripeWebhook(Request $request): JsonResponse
    {
        //TODO::Implement Stripe Webhook for Transfer, Refund

        $payload = $request->getContent();
        $signature = $this->generateTransactionSignature($payload, config('gateway.stripe.key'));
        $event = null;
        $endpoint_secret = config()->get('gateway.stripe.endpoint_secret');
        if ($endpoint_secret) {
            $sig_header = request()->header('Stripe-Signature');
            try {
                $event = \Stripe\Webhook::constructEvent(
                    $payload, $sig_header, $endpoint_secret
                );
            } catch(\Stripe\Exception\SignatureVerificationException $e) {
                Log::error($e);
                return response()->json(['message' => "Webhook error while validating signature."], 400);
            }
        } else {
            try {
                $event = \Stripe\Event::constructFrom(
                    json_decode($payload, true)
                );
            } catch(\UnexpectedValueException $e) {
                return response()->json(['message' => "Invalid payload"], 400);
            }
        }

        switch ($event->type) {
            case 'checkout.session.completed':
            case 'checkout.session.async_payment_succeeded':
                $checkoutSession = $event->data->object;
                return $this->checkStripePaymentStatus($checkoutSession);
                break;
            case 'payment_intent.succeeded':
                $paymentIntent = $event->data->object;
                return $this->handlePaymentIntentSucceeded($paymentIntent, $signature);
                break;
            default:
                return response()->json(['message' => "Received unknown event type " . $event->type], 400);
        }
    }

    public function paystackWebhook(Request $request): JsonResponse
    {
        //TODO::Implement Paystack Webhook for Transfer, Refund

        Log::info($request->getContent());
        $payload = $request->getContent();
        $signature = $this->generateTransactionSignature($payload, config('gateway.paystack.key'));
        if ($signature !== $request->header('x-paystack-signature')) {
            return response()->json(['message' => "Invalid signature"], 400);
        }

        try {
            $event = json_decode($payload, true);
            switch ($event->event) {
                case 'charge.success':
                    $checkoutSession = $event->data;
                    return $this->checkPaystackPaymentStatus($checkoutSession, $signature);
                    break;
                default:
                    return response()->json(['message' => "Received unknown event type " . $event->event], 400);
            }
        } catch(\UnexpectedValueException $e) {
            return response()->json(['message' => "Invalid payload"], 400);
        }
    }

    private function checkStripePaymentStatus($checkoutSession): JsonResponse
    {
        $paymentTransaction = PaymentTransaction::query()->where('transaction_ref', $checkoutSession->id)->first();
        if (!$paymentTransaction) {
            return response()->json(['message' => "Error fetching payment transaction of reference ' . $checkoutSession->id . '. Please refresh page in a few seconds", 401]);
        }

        $paymentGatewayOption = PaymentGatewayOption::query()->where('id', $paymentTransaction->payment_gateway_option_id)->first();
        if (!$paymentGatewayOption) {
            return response()->json(['message' => 'Payment gateway for the specified transaction was not found.'], 402);
        }

        $paymentService = new PaymentIntegration();
        try {
            $responseArray = $paymentService->checkPaymentStatus($paymentTransaction, $paymentGatewayOption);

            if ($responseArray['error']) {
                return response()->json(['message' => $responseArray['message']], 403);
            } else {
                return response()->json(['message' => $responseArray['message']], 200);
            }
        } catch (Exception $e) {
            Log::error($e);
            return response()->json(['message' => $e->getMessage()], 404);
        }
    }

    private function handlePaymentIntentSucceeded($paymentIntent, $signature): JsonResponse
    {
        $paymentTransaction = PaymentTransaction::query()->where('transaction_ref', $paymentIntent->id)->first();
        if (!$paymentTransaction) {
            return response()->json(['message' => "Error fetching payment transaction of reference ' . $paymentIntent->id . '. Please refresh page in a few seconds", 401]);
        }

        $paymentTransaction->status = 'successful';
        if (!$this->checkIfNotificationHasBeenProcessed($signature)) {
            $paymentTransaction->signature = $signature;
        }
        $paymentTransaction->save();
        OrderPaid::dispatch(null, $paymentTransaction->payable_id);
        return response()->json(['message' => "Payment is successful"], 200);
    }

    private function checkPaystackPaymentStatus($checkoutSession, $signature): JsonResponse
    {
        $paymentTransaction = PaymentTransaction::query()->where('payment_ref', $checkoutSession->reference)->first();
        if (!$paymentTransaction) {
            return response()->json(['message' => "Error fetching payment transaction of reference ' . $checkoutSession->reference . '. Please refresh page in a few seconds", 401]);
        }

        $paymentGatewayOption = PaymentGatewayOption::query()->where('id', $paymentTransaction->payment_gateway_option_id)->first();
        if (!$paymentGatewayOption) {
            return response()->json(['message' => 'Payment gateway for the specified transaction was not found.'], 402);
        }

        $paymentService = new PaymentIntegration();
        try {
            $responseArray = $paymentService->processPaystackCheckStatusUsingTransactionData($signature, $paymentTransaction, $checkoutSession);

            if ($responseArray['error']) {
                return response()->json(['message' => $responseArray['message']], 403);
            } else {
                return response()->json(['message' => $responseArray['message']], 200);
            }
        } catch (Exception $e) {
            Log::error($e);
            return response()->json(['message' => $e->getMessage()], 404);
        }
    }
}
