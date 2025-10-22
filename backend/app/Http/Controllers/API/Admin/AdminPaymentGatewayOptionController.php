<?php

namespace App\Http\Controllers\API\Admin;

use App\Http\Controllers\Controller;
use App\Http\Requests\ListPaymentGatewayOptionRequest;
use App\Http\Requests\StorePaymentGatewayOptionRequest;
use App\Http\Requests\UpdatePaymentGatewayOptionRequest;
use App\Services\PaymentGatewayOptionService;
use Exception;
use Illuminate\Http\JsonResponse;

class AdminPaymentGatewayOptionController extends Controller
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
     *]
     * @param StorePaymentGatewayOptionRequest $request
     * @return JsonResponse
     * @throws Exception
     */
    public function store(StorePaymentGatewayOptionRequest $request): JsonResponse
    {
        try {
            $paymentGatewayOption = $this->paymentGatewayOptionService->create($request);
            return response()->json(['message' => "Payment Gateway Option created successfully", 'data' => $paymentGatewayOption], 201);
        } catch (Exception $e) {
            return response()->json(['error' => $e->getMessage()], 422);
        }
    }

    /**
     * Display the specified resource.
     *
     * @param string $paymentGatewayOption
     * @return JsonResponse
     */
    public function show(string $paymentGatewayOption): JsonResponse
    {
        $paymentGatewayOption = $this->paymentGatewayOptionService->findByIdOrUuid($paymentGatewayOption);
        if (!$paymentGatewayOption) {
            return response()->json(['message' => 'Payment Gateway Option not found.'], 404);
        }
        return response()->json($paymentGatewayOption);
    }

    /**
     * Update the specified resource in storage.
     *
     * @param UpdatePaymentGatewayOptionRequest $request
     * @param string $paymentGatewayOption
     * @return JsonResponse
     */
    public function update(UpdatePaymentGatewayOptionRequest $request, string $paymentGatewayOption): JsonResponse
    {
        try {
            $paymentGatewayOption = $this->paymentGatewayOptionService->findByIdOrUuid($paymentGatewayOption);
            if (!$paymentGatewayOption) {
                return response()->json(['message' => 'Payment Gateway Option not found.'], 404);
            }
            $paymentGatewayOption = $this->paymentGatewayOptionService->update($paymentGatewayOption, $request);
            return response()->json(['message' => "Payment Gateway Option updated successfully", 'data' => $paymentGatewayOption]);
        } catch (Exception $e) {
            return response()->json(['error' => $e->getMessage()], 422);
        }
    }

    /**
     * Remove the specified resource from storage.
     *
     * @param string $slug
     * @return JsonResponse
     */
    public function destroy(string $slug): JsonResponse
    {
        $paymentGatewayOption = $this->paymentGatewayOptionService->findByIdOrUuid($slug);
        if (!$paymentGatewayOption) {
            return response()->json(['message' => 'Payment Gateway Option not found.'], 404);
        }
        $this->paymentGatewayOptionService->delete($paymentGatewayOption);
        return response()->json(['message' => "Payment Gateway Option deleted successfully"]);
    }
}
