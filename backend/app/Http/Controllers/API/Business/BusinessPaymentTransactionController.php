<?php

namespace App\Http\Controllers\API\Business;

use App\Http\Controllers\Controller;
use App\Models\PaymentTransaction;
use App\Services\Business\BusinessPaymentTransactionService;
use Illuminate\Http\JsonResponse;
use Illuminate\Http\Request;
use Illuminate\Validation\Rule;

class BusinessPaymentTransactionController extends Controller
{
    protected BusinessPaymentTransactionService $paymentTransactionService;

    public function __construct(BusinessPaymentTransactionService $paymentTransactionService)
    {
        $this->paymentTransactionService = $paymentTransactionService;
    }

    public function index(Request $request): JsonResponse
    {
        $validatedData = $request->validate([
            'start_date' => 'nullable|sometimes|date',
            'end_date' => 'nullable|sometimes|date|after_or_equal:start_date',
            'status' => ['nullable', 'string', Rule::in(PaymentTransaction::STATUS)],
            'per_page' => 'nullable|integer|min:1|max:1000',
        ]);

        $response = $this->paymentTransactionService->getTransactions($validatedData);
        return response()->json($response);
    }

    public function show($orderItem, $transaction): JsonResponse
    {
        $transaction = $this->paymentTransactionService->findByUuid($orderItem, $transaction);
        if (!$transaction) {
            return response()->json(['message' => 'Transaction not found'], 404);
        }
        return response()->json($transaction);
    }

    public function downloadList(Request $request): JsonResponse
    {
        //TODO:Complete the download logic
        $validatedData = $request->validate([
            'start_date' => 'nullable|sometimes|date',
            'end_date' => 'nullable|sometimes|date|after_or_equal:start_date',
            'status' => ['nullable', 'string', Rule::in(PaymentTransaction::STATUS)],
        ]);

        $response = $this->paymentTransactionService->getTransactions($validatedData);
        return response()->json($response);
    }
}
