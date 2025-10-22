<?php

namespace App\Http\Controllers\API;

use App\Http\Controllers\Controller;
use App\Http\Requests\ListPaymentGatewayOptionRequest;
use App\Services\PaymentGatewayOptionService;
use Illuminate\Http\JsonResponse;

class PaymentGatewayOptionController extends Controller
{
    public function __construct(protected PaymentGatewayOptionService $paymentGatewayOptionService)
    {}

    /**
     * Display a listing of the resource.
     *
     * @param ListPaymentGatewayOptionRequest $request
     * @return JsonResponse
     */
    public function index(ListPaymentGatewayOptionRequest $request): JsonResponse
    {
        $paymentGatewayOptions = $this->paymentGatewayOptionService->getAll($request->query('per_page', 15));
        return response()->json($paymentGatewayOptions);
    }

    /**
     * Display the specified resource.
     *
     * @param string $paymentGatewayOption
     * @return JsonResponse
     */
    public function show(string $slug): JsonResponse
    {
        $paymentGatewayOption = $this->paymentGatewayOptionService->findByIdOrUuid($slug);
        if (!$paymentGatewayOption) {
            return response()->json(['message' => 'Payment Gateway Option not found.'], 404);
        }
        return response()->json($paymentGatewayOption);
    }
}
