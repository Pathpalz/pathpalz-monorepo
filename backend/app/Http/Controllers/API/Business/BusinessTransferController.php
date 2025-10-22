<?php

namespace App\Http\Controllers\API\Business;

use App\Http\Controllers\Controller;
use App\Models\Transfer;
use App\Services\TransferService;
use App\Services\Payment_Integration\PaystackService;
use App\Services\Payment_Integration\StripeService;
use Illuminate\Http\JsonResponse;
use Illuminate\Http\Request;

class BusinessTransferController extends Controller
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
        $validatedData['business_id'] = request()->user['id'];

        $transfers = $this->transferService->getTransfers($validatedData);
        return response()->json($transfers);
    }

    public function show(string $transferSlug): JsonResponse
    {
        $transfer = $this->transferService->findBySlug($transferSlug, request()->user['id']);
        if (!$transfer) {
            return response()->json(['message' => 'Transfer record not found'], 404);
        }
        return response()->json($transfer);
    }
}
