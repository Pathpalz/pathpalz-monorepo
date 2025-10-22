<?php

namespace App\Http\Controllers\API\Admin;

use App\Http\Controllers\Controller;
use App\Models\PaymentGatewayOption;
use App\Models\Transfer;
use App\Services\TransferService;
use App\Services\Payment_Integration\PaystackService;
use App\Services\Payment_Integration\StripeService;
use Illuminate\Http\JsonResponse;
use Illuminate\Http\Request;
use Exception;
use Illuminate\Support\Facades\Log;
use Throwable;

class AdminTransferController extends Controller
{
    protected TransferService $transferService;
    protected PaystackService $paystackService;
    protected StripeService $stripeService;

    public function __construct(TransferService $transferService, PaystackService $paystackService, StripeService $stripeService)
    {
        $this->transferService = $transferService;
        $this->paystackService = $paystackService;
        $this->stripeService = $stripeService;
    }

    public function index(Request $request): JsonResponse
    {
        $validatedData = $request->validate([
            'start_date' => 'nullable|sometimes|date',
            'end_date' => 'nullable|sometimes|date|after_or_equal:start_date',
            'status' => ['nullable', 'string', 'in', Transfer::STATUS],
            'currency' => 'nullable|string',
            'min_amount' => 'nullable|numeric|min:0',
            'max_amount' => 'nullable|numeric|min:0|gte:min_amount',
            'per_page' => 'nullable|integer|min:1|max:1000',
        ]);

        $transfers = $this->transferService->getTransfers($validatedData);
        return response()->json($transfers);
    }

    public function show(string $transferSlug): JsonResponse
    {
        $transfer = $this->transferService->findBySlug($transferSlug);
        if (!$transfer) {
            return response()->json(['message' => 'Transfer record not found'], 404);
        }
        return response()->json($transfer);
    }

    public function store(Request $request): JsonResponse
    {
        $request->validate([
            'payment_gateway_option' => 'required|exists:payment_gateway_options,slug',
            'recipient_name' => 'required|string|max:255',
            'account_number' => 'required|string|digits_between:10,12',
            'bank_code' => 'required|string|max:10',
            'bank_name' => 'required|string|max:255',
            'amount' => 'required|numeric|min:100',
            'currency' => 'required|string|size:3',
            'notes' => 'nullable|string|max:1000',
            'save_details' => 'required|boolean',
        ]);

        try {
            $adminUser = request()->user;
            if (!$adminUser) {
                throw new Exception("Authenticated user not found.");
            }

            $paymentGatewayOption = PaymentGatewayOption::query()->where('slug', $request->payment_gateway_option)->first();
            if (!$paymentGatewayOption) {
                throw new Exception("Payment gateway option not found.");
            }

            $request->merge([
                'payment_platform' => strtolower($paymentGatewayOption->name),
            ]);

            $transfer = $this->transferService->initiateBankTransfer($request->all(), $adminUser['id']);

            return response()->json(['message' => "Bank transfer initiated successfully. Status: {$transfer->status}. Internal Ref: {$transfer->internal_reference}."]);

        } catch (Exception $e) {
            return response()->json(['message' =>'Bank transfer failed: ' . $e->getMessage()], 422);
        }
    }

    /**
     * Handle incoming webhooks for transfer status updates.
     * This method should be publicly accessible, without CSRF protection.
     *
     * @param Request $request
     * @param string $platform (e.g., 'paystack', 'stripe')
     * @return JsonResponse
     * @throws Throwable
     */
    public function handleWebhook(Request $request, string $platform): JsonResponse
    {
        try {
            $this->transferService->handleTransferWebhook(
                $platform,
                $request->getContent(),
                $request->headers->all()
            );

            return response()->json(['message' => 'Transfer Webhook received and processed'], 200);

        } catch (Exception $e) {
            Log::error("Error processing {$platform} transfer webhook: " . $e->getMessage(), ['payload' => $request->all(), 'headers' => $request->headers->all()]);
            return response()->json(['message' => 'Transfer Webhook processing failed', 'error' => $e->getMessage()], 200);
        }
    }
}
