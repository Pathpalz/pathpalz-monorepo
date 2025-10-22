<?php

namespace App\Http\Controllers\API\Admin;

use App\Http\Controllers\Controller;
use App\Models\PaymentTransaction;
use App\Services\Admin\AdminPaymentTransactionService;
use Illuminate\Http\JsonResponse;
use Illuminate\Http\Request;
use Illuminate\Validation\Rule;

class AdminPaymentTransactionController extends Controller
{
    protected AdminPaymentTransactionService $paymentTransactionService;

    public function __construct(AdminPaymentTransactionService $paymentTransactionService)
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

    public function show($transaction): JsonResponse
    {
        $transaction = $this->paymentTransactionService->findByUuid($transaction);
        if (!$transaction) {
            return response()->json(['message' => 'Transaction not found'], 404);
        }
        return response()->json($transaction);
    }

    /**
     * @throws \Exception
     */
    public function verifyBankDetails(Request $request): JsonResponse
    {
        $validatedData = $request->validate([
            'account_number' => 'required|string|max:20',
            'bank_code' => 'required|string|max:10',
        ]);

        $response = $this->paymentTransactionService->verifyBankDetails($validatedData);
        if (empty($response)) {
            return response()->json(['message' => 'Error occurred verifying bank details'], 422);
        }
        return response()->json($response);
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
