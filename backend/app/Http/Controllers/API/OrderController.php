<?php

namespace App\Http\Controllers\API;

use App\Enums\OrderStatusEnum;
use App\Http\Controllers\Controller;
use App\Http\Requests\GuestListOrderRequest;
use App\Http\Requests\GuestStoreOrderRequest;
use App\Http\Requests\GuestUpdateOrderRequest;
use App\Http\Requests\ListOrderRequest;
use App\Http\Requests\PayForOrderRequest;
use App\Models\Order;
use App\Models\PaymentGatewayOption;
use App\Models\PaymentTransaction;
use App\Models\User;
use App\Services\Admin\ProductTagActionService;
use App\Services\OrderService;
use App\Services\Payment_Integration\PaymentIntegration;
use Exception;
use Illuminate\Http\JsonResponse;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Log;
use Psr\Container\ContainerExceptionInterface;
use Psr\Container\NotFoundExceptionInterface;

class OrderController extends Controller
{
    public function __construct(protected OrderService $orderService)
    {}

    public function index(GuestListOrderRequest $request): JsonResponse
    {
        $orders = $this->orderService->getAll($request);
        return response()->json($orders);
    }

    /**
     *
     * @param GuestStoreOrderRequest $request
     * @return JsonResponse
     */
    public function store(GuestStoreOrderRequest $request): JsonResponse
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
    public function show(Request $request, string $order): JsonResponse
    {
        $request->validate([
            'email' => 'required|email|exists:users,email',
        ]);

        $order = $this->orderService->findByIdOrUuid($order, $request->email);
        if (!$order) {
            return response()->json(['message' => 'Order not found.'], 404);
        }
        return response()->json($order);
    }

    /**
     * @throws Exception
     */
    public function listByItemsDetails(ListOrderRequest $request): JsonResponse
    {
        $request->validate([
            'email' => 'required|email|exists:users,email',
        ]);

        $user = User::query()->where('email', $request->input('email'))->first();
        if (!$user) {
            throw new Exception('Your email does not exist on our platform');
        }
        $orders = $this->orderService->listByItemsDetails($request, $user->id);
        return response()->json($orders);
    }

    /**
     * Update the specified resource in storage.
     *
     * @param GuestUpdateOrderRequest $request
     * @param string $order
     * @return JsonResponse
     */
    public function update(GuestUpdateOrderRequest $request, string $order): JsonResponse
    {
        try {
            $order = $this->orderService->findByIdOrUuid($order, $request->input('user_details')['email']);
            if (!$order) {
                return response()->json(['message' => 'Order not found.'], 404);
            }
            $productTagsService = new ProductTagActionService();
            $totalDiscount = $productTagsService->applyTagActionsToEachItems($order);
            $order = $this->orderService->update($order, $request, $totalDiscount);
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
        $request->validate([
            'email' => 'required|email|exists:users,email',
        ]);

        $order = $this->orderService->findByIdOrUuid($slug, $request->input('email'));
        if (!$order) {
            return response()->json(['message' => 'Order not found.'], 404);
        }
        $this->orderService->cancelAnOrder($order);
        return response()->json(['message' => "Order has been cancelled successfully"]);
    }

    /**
     * @throws Exception
     */
    public function applyGiftCardToOrder(Request $request, string $order): JsonResponse
    {
        $request->validate([
            'email' => 'required|email|exists:users,email',
            'code' => 'nullable|string|exists:gift_card_users,code',
        ]);

        $order = $this->orderService->findByIdOrUuid($order, $request->input('email'));
        if (!$order) {
            return response()->json(['message' => 'Order not found.'], 404);
        }
        $this->orderService->applyGiftCardToOrder($order, $request);
        return response()->json(['message' => "Gift Card has been applied to your order successfully"]);
    }

    public function pay(PayForOrderRequest $request, string $slug): JsonResponse
    {
        $request->validate([
            'email' => 'required|email|exists:users,email',
        ]);

        $paymentGatewayOption = PaymentGatewayOption::query()->where('slug', $request->input('payment_option'))->first();
        if (!$paymentGatewayOption) {
            return response()->json(['message' => 'Payment gateway option not found.'], 404);
        }

        $order = $this->orderService->findByIdOrUuid($slug, $request->input('email'));
        if (!$order) {
            return response()->json(['message' => 'Order not found.'], 404);
        }

        if ($order->status === OrderStatusEnum::Paid) {
            return response()->json(['message' => 'Order has been paid for']);
        }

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

    //     $order = Order::query()
    //         ->where('slug', $order)
    //         ->with(['items', 'items.product', 'shippingDetails', 'shippingOption', 'user'])
    //         ->first();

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

    $order = Order::query()
        ->where('slug', $order)
        ->with(['items', 'items.product', 'shippingDetails', 'shippingOption', 'user'])
        ->first();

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

        $responsePayload = [
            'error' => $responseArray['error'],
            'message' => $responseArray['message'],
            'data' => [
                'order' => $order->refresh(),
                'transaction_ref' => $paymentTransaction->transaction_ref,
                'payment_ref' => $paymentTransaction->payment_ref,
            ]
        ];

        $statusCode = $responseArray['error'] ? 422 : 200;

        return response()->json($responsePayload, $statusCode);

    } catch (Exception $e) {
        Log::error($e);
        return response()->json([
            'message' => $e->getMessage()
        ], 422);
    }
}



}
