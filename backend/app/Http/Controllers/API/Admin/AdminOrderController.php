<?php

namespace App\Http\Controllers\API\Admin;

use App\Http\Controllers\Controller;
use App\Http\Requests\ListOrderRequest;
use App\Http\Requests\UpdateOrderStatusRequest;
use App\Models\PaymentGatewayOption;
use App\Models\PaymentTransaction;
use App\Services\Admin\AdminOrderService;
use App\Services\Payment_Integration\PaymentIntegration;
use Exception;
use Illuminate\Http\JsonResponse;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Log;

class AdminOrderController extends Controller
{
    public function __construct(protected AdminOrderService $orderService)
    {}

    public function index(ListOrderRequest $request): JsonResponse
    {
        $orders = $this->orderService->getAll($request->input('per_page', 15));
        return response()->json($orders);
    }

    /**
     * Display the specified resource.
     *
     * @param string $order
     * @return JsonResponse
     */
    public function show(string $order): JsonResponse
    {
        $order = $this->orderService->findByIdOrUuid($order);
        if (!$order) {
            return response()->json(['message' => 'Order not found.'], 404);
        }
        return response()->json($order);
    }

    /**
     * Remove the specified resource from storage.
     *
     * @param string $slug
     * @return JsonResponse
     */
    public function destroy(string $slug): JsonResponse
    {
        $order = $this->orderService->findByIdOrUuid($slug);
        if (!$order) {
            return response()->json(['message' => 'Order not found.'], 404);
        }
        $this->orderService->delete($order);
        return response()->json(['message' => "Order deleted successfully"]);
    }

    /**
     * @throws Exception
     */
    public function updateStatus(UpdateOrderStatusRequest $request, string $slug): JsonResponse
    {
        $order = $this->orderService->findByIdOrUuid($slug);
        if (!$order) {
            return response()->json(['message' => 'Order not found.'], 404);
        }
        $this->orderService->updateOrderStatus($request, $order);
        return response()->json(['message' => "Order status updated successfully"]);
    }

    /**
     * @throws Exception
     */
    public function cancelAnOrder(Request $request, string $slug): JsonResponse
    {
        $order = $this->orderService->findByIdOrUuid($slug);
        if (!$order) {
            return response()->json(['message' => 'Order not found.'], 404);
        }
        $this->orderService->cancelAnOrder($order);
        return response()->json(['message' => "Order has been cancelled successfully"]);
    }

    public function getPaymentTransactions($order): JsonResponse
    {
        $order = $this->orderService->findByIdOrUuid($order);
        if (!$order) {
            return response()->json(['message' => 'Order not found.'], 404);
        }

        $paymentTransactions = $order->payments;
        if (!$paymentTransactions) {
            return response()->json(['message' => 'Error fetching payment transactions for order'], 404);
        }
        return response()->json($paymentTransactions);
    }

    /**
     * @throws Exception
     */
    public function checkPaymentStatus($order, $reference): JsonResponse
    {
        $paymentTransaction = PaymentTransaction::query()->where('transaction_ref', $reference)->first();
        if (!$paymentTransaction) {
            return response()->json(['message' => 'Error fetching payment transaction of reference ' . $reference . '.'], 404);
        }

        $paymentGatewayOption = PaymentGatewayOption::query()->where('id', $paymentTransaction->payment_gateway_option_id)->first();
        if (!$paymentGatewayOption) {
            return response()->json(['message' => 'Payment gateway for the specified transaction was not found.'], 404);
        }

        $order = $this->orderService->findByIdOrUuid($order);
        if (!$order) {
            return response()->json(['message' => 'Order not found.'], 404);
        }

        if ($paymentTransaction->payable_id != $order->id) {
            return response()->json(['message' => 'Payment transaction does not belong to this order.'], 404);
        }

        $paymentService = new PaymentIntegration();
        try {
            $responseArray = $paymentService->checkPaymentStatus($paymentTransaction, $paymentGatewayOption);

            if ($responseArray['error']) {
                return response()->json(['error' => $responseArray['error'], 'message' => $responseArray['message'], 'data' => $order], 422);
            } else {
                return response()->json(['error' => $responseArray['error'], 'message' => $responseArray['message'], 'data' => $order], 200);
            }
        } catch (Exception $e) {
            Log::error($e);
            return response()->json(['message' => $e], 422);
        }
    }
}
