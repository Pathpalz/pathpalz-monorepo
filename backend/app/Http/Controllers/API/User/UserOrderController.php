<?php

namespace App\Http\Controllers\API\User;

use App\Enums\OrderStatusEnum;
use App\Http\Controllers\Controller;
use App\Http\Requests\ListOrderRequest;
use App\Http\Requests\PayForOrderRequest;
use App\Http\Requests\StoreOrderRequest;
use App\Models\PaymentGatewayOption;
use App\Models\PaymentTransaction;
use App\Services\Payment_Integration\PaymentIntegration;
use App\Services\UserOrderService;
use Exception;
use Illuminate\Http\JsonResponse;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Log;
use Psr\Container\ContainerExceptionInterface;
use Psr\Container\NotFoundExceptionInterface;

class UserOrderController extends Controller
{
    public function __construct(protected UserOrderService $orderService)
    {}

    public function index(ListOrderRequest $request): JsonResponse
    {
        $orders = $this->orderService->getAll($request);
        return response()->json($orders);
    }

    public function listByItemsDetails(ListOrderRequest $request): JsonResponse
    {
        $orders = $this->orderService->listByItemsDetails($request);
        return response()->json($orders);
    }

    /**
     *
     * @param StoreOrderRequest $request
     * @return JsonResponse
     * @throws Exception
     */
    public function store(StoreOrderRequest $request): JsonResponse
    {
        try {
            $order = $this->orderService->create($request);
            return response()->json(['message' => "Order created successfully", 'data' => $order], 201);
        } catch (Exception $e) {
            return response()->json(['error' => $e->getMessage()], 422);
        }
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
        $this->orderService->calculateOrderVat($order);
        return response()->json($order);
    }

    /**
     * Update the specified resource in storage.
     *
     * @param StoreOrderRequest $request
     * @param string $order
     * @return JsonResponse
     */
    public function update(StoreOrderRequest $request, string $order): JsonResponse
    {
        try {
            $order = $this->orderService->findByIdOrUuid($order);
            if (!$order) {
                return response()->json(['message' => 'Order not found.'], 404);
            }

            $order = $this->orderService->create($request);
            $this->orderService->calculateOrderVat($order);
            return response()->json(['message' => "Order updated successfully", 'data' => $order]);
        } catch (Exception $e) {
            return response()->json(['error' => $e->getMessage()], 422);
        }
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

    /**
     * @throws Exception
     */
    public function applyGiftCardToOrder(string $slug): JsonResponse
    {
        $order = $this->orderService->findByIdOrUuid($slug);
        if (!$order) {
            return response()->json(['message' => 'Order not found.'], 404);
        }
        if ($order->status === OrderStatusEnum::Paid) {
            return response()->json(['message' => 'Order has been paid for']);
        }
        try {
            $resp = $this->orderService->applyGiftCardToOrder($order);
        } catch (Exception $e) {
            return response()->json(['message' => $e->getMessage()], 422);
        }
        return response()->json($resp);
    }

    public function pay(PayForOrderRequest $request, string $slug): JsonResponse
    {
        $paymentGatewayOption = PaymentGatewayOption::query()->where('slug', $request->input('payment_option'))->first();
        if (!$paymentGatewayOption) {
            return response()->json(['message' => 'Payment gateway option not found.'], 404);
        }

        $order = $this->orderService->findByIdOrUuid($slug);
        if (!$order) {
            return response()->json(['message' => 'Order not found.'], 404);
        }

        if ($order->status === OrderStatusEnum::Paid) {
            return response()->json(['message' => 'Order has been paid for']);
        }

        $this->orderService->calculateOrderVat($order);
        $paymentService = new PaymentIntegration();
        try {
            $responseArray = $paymentService->checkOutWithPayOption($order, $paymentGatewayOption);
            if ($responseArray['error']) {
                return response()->json(['error' => $responseArray['error'], 'message' => $responseArray['message'], 'checkout_url' => $responseArray['checkout_url']], 422);
            } else {
                return response()->json(['error' => $responseArray['error'], 'message' => $responseArray['message'], 'checkout_url' => $responseArray['checkout_url']], 200);
            }
        } catch (NotFoundExceptionInterface|ContainerExceptionInterface $e) {
            Log::error($e);
            return response()->json(['error' => $e->getMessage()], 422);
        }
    }

    /**
     * @throws Exception
     */
    // public function checkPaymentStatus($order, $reference): JsonResponse
    // {
    //     $paymentTransaction = PaymentTransaction::query()->where('transaction_ref', $reference)->first();
    //     if (!$paymentTransaction) {
    //         return response()->json(['message' => 'Error fetching payment transaction of reference ' . $reference . '. Please refresh page in a few seconds'], 404);
    //     }

    //     $paymentGatewayOption = PaymentGatewayOption::query()->where('id', $paymentTransaction->payment_gateway_option_id)->first();
    //     if (!$paymentGatewayOption) {
    //         return response()->json(['message' => 'Payment gateway for the specified transaction was not found.'], 404);
    //     }

    //     $order = $this->orderService->findByIdOrUuid($order);
    //     if (!$order) {
    //         return response()->json(['message' => 'Order not found.'], 404);
    //     }

    //     if ($paymentTransaction->payable_id != $order->id) {
    //         return response()->json(['message' => 'Payment transaction does not belong to this order.'], 404);
    //     }

    //     $paymentService = new PaymentIntegration();
    //     try {
    //         $responseArray = $paymentService->checkPaymentStatus($paymentTransaction, $paymentGatewayOption);

    //         if ($responseArray['error']) {
    //             return response()->json(['error' => $responseArray['error'], 'message' => $responseArray['message'], 'data' => $order], 422);
    //         } else {
    //             return response()->json(['error' => $responseArray['error'], 'message' => $responseArray['message'], 'data' => $order], 200);
    //         }
    //     } catch (Exception $e) {
    //         Log::error($e);
    //         return response()->json(['message' => $e], 422);
    //     }
    // }


    public function checkPaymentStatus($order, $reference): JsonResponse
    {
        $paymentTransaction = PaymentTransaction::query()
            ->where('payment_ref', $reference)
            ->first();

        if (!$paymentTransaction) {
            return response()->json([
                'message' => 'Error fetching payment transaction of reference ' . $reference . '. Please refresh page in a few seconds'
            ], 404);
        }

        $paymentGatewayOption = PaymentGatewayOption::query()
            ->where('id', $paymentTransaction->payment_gateway_option_id)
            ->first();

        if (!$paymentGatewayOption) {
            return response()->json([
                'message' => 'Payment gateway for the specified transaction was not found.'
            ], 404);
        }

        $order = $this->orderService->findByIdOrUuid($order);
        if (!$order) {
            return response()->json([
                'message' => 'Order not found.'
            ], 404);
        }

        if ($paymentTransaction->payable_id != $order->id) {
            return response()->json([
                'message' => 'Payment transaction does not belong to this order.'
            ], 404);
        }

        $paymentService = new PaymentIntegration();

        try {
            $responseArray = $paymentService->checkPaymentStatus($paymentTransaction, $paymentGatewayOption);

            $payload = [
                'order' => $order->refresh(),
                'transaction_ref' => $paymentTransaction->transaction_ref,
                'payment_ref' => $paymentTransaction->payment_ref,
            ];

            return response()->json([
                'error' => $responseArray['error'],
                'message' => $responseArray['message'],
                'data' => $payload,
            ], $responseArray['error'] ? 422 : 200);

        } catch (Exception $e) {
            Log::error($e);
            return response()->json([
                'message' => $e->getMessage()
            ], 422);
        }
    }

}
