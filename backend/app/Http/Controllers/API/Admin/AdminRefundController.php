<?php

namespace App\Http\Controllers\API\Admin;

use App\Http\Controllers\Controller;
use App\Models\PaymentTransaction;
use App\Models\Refund;
use App\Services\RefundService;
use Illuminate\Http\JsonResponse;
use Illuminate\Http\Request;
use Exception;
use Illuminate\Support\Facades\Log;
use Illuminate\Validation\Rule;

class AdminRefundController extends Controller
{
    protected RefundService $refundService;

    public function __construct(RefundService $refundService)
    {
        $this->refundService = $refundService;
    }

    public function index(Request $request): JsonResponse
    {
        $validatedData = $request->validate([
            'start_date' => 'nullable|sometimes|date',
            'end_date' => 'nullable|sometimes|date|after_or_equal:start_date',
            'status' => ['nullable', 'string', Rule::in(Refund::STATUS)],
            'per_page' => 'nullable|integer|min:1|max:1000',
        ]);

        $response = $this->refundService->getRefunds($validatedData);
        return response()->json($response);
    }

    public function show($refund): JsonResponse
    {
        $refund = $this->refundService->findByUuid($refund);
        if (!$refund) {
            return response()->json(['message' => 'Refund not found'], 404);
        }
        return response()->json($refund);
    }

    public function store(Request $request, $transaction): JsonResponse
    {
        $paymentTransaction = PaymentTransaction::where('slug', $transaction)->first();

        if (!$paymentTransaction) {
            return response()->json(['message' => 'Transaction not found.'], 404);
        }

        if ($paymentTransaction->status !== 'successful') {
            return response()->json(['message' => 'Only successful transactions can be refunded.'], 400);
        }

        $remainingRefundable = $paymentTransaction->amount_paid - $paymentTransaction->refunded_amount;

        $request->validate([
            'amount' => [
                'required',
                'numeric',
                'min:0.01',
                "max:{$remainingRefundable}",
            ],
            'reason' => 'required|string|max:500',
        ]);

        try {
            $adminUser = request()->user;
            if (!$adminUser) {
                throw new Exception("Authenticated user not found.");
            }

            $refund = $this->refundService->initiateRefund(
                $paymentTransaction,
                $request->input('amount'),
                $request->input('reason'),
                $adminUser['id'],
            );

            return response()->json(['message' => "Refund initiated successfully for {$refund->amount} {$paymentTransaction->currency}. Status: {$refund->status}.",
                'data' => $refund], 200);

        } catch (Exception $e) {
            return response()->json(['message' => 'Error initiating refund: ' . $e->getMessage()], 400);
        }
    }

    public function handleWebhook(Request $request, string $platform)
    {
        try {
            $this->refundService->handleRefundWebhook(
                $platform,
                $request->getContent(),
                $request->headers->all()
            );

            return response()->json(['message' => 'Webhook received and processed'], 200);

        } catch (Exception $e) {
            Log::error("Error processing {$platform} refund webhook: " . $e->getMessage(), ['payload' => $request->all(), 'headers' => $request->headers->all()]);
            return response()->json(['message' => 'Webhook processing failed', 'error' => $e->getMessage()], 200);
        } catch (\Throwable $e) {
            Log::error("Unexpected error processing {$platform} refund webhook: " . $e->getMessage(), ['payload' => $request->all(), 'headers' => $request->headers->all()]);
            return response()->json(['message' => 'Unexpected error occurred', 'error' => $e->getMessage()], 500);
        }
    }
}
