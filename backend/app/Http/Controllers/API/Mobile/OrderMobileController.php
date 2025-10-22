<?php

namespace App\Http\Controllers\API\Mobile;

use App\Enums\OrderStatusEnum;
use App\Http\Controllers\Controller;
use App\Models\Order;
use App\Models\PaymentGatewayOption;
use App\Models\User;
use App\Services\OrderService;
use App\Services\Payment_Integration\PaymentIntegration;
use Exception;
use Illuminate\Http\JsonResponse;
use Illuminate\Http\Request;
use Illuminate\Validation\Rule;

class OrderMobileController extends Controller
{
    public function __construct(protected OrderService $orderService)
    {}

    /**
     * @throws Exception
     */
    public function pay(Request $request, string $slug): JsonResponse
    {
        $request->validate([
            'payment_option' => 'required|exists:payment_gateway_options,slug',
            'user_id' => [Rule::requiredIf(function () use ($request) {
                (!$request->has('email') || is_null($request->email));
            }), Rule::exists('users', 'id')],
            'email' => [Rule::requiredIf(function () use ($request) {
                (!$request->has('user_id') || is_null($request->user_id));
            }), Rule::exists('users', 'email')]
        ]);

        if ($request->has('email') && !is_null($request->email)) {
            $user = User::query()->where('email', $request->email)->first();
            if (!$user) {
                throw new Exception('Your email does not exist on our platform');
            }
        } elseif ($request->has('user_id') && !is_null($request->user_id)) {
            $user = User::query()->where('id', $request->user_id)->first();
            if (!$user) {
                throw new Exception('Your user record does not exist on our platform');
            }
        } else {
            throw new Exception('User ID or email is required');
        }
        

        $paymentGatewayOption = PaymentGatewayOption::query()->where('slug', $request->input('payment_option'))->first();
        if (!$paymentGatewayOption) {
            return response()->json(['message' => 'Payment gateway option not found.'], 404);
        }

        $order = Order::query()->where('user_id', $user->id)
            ->where('order_number', $slug)
            ->with(['items', 'items.product', 'shippingDetails', 'shippingOption', 'user'])
            ->first();

        if (!$order) {
            return response()->json(['message' => 'Order not found.'], 404);
        }

        if ($order->status === OrderStatusEnum::Paid) {
            return response()->json(['message' => 'Order has been paid for']);
        }

        $paymentGateway = strtolower($paymentGatewayOption->name);
        $paymentService = new PaymentIntegration();
        $resp = [];
        switch ($paymentGateway) {
            case 'stripe':
                $resp = $paymentService->payUsingStripeOnMobile($order, $paymentGatewayOption);
                break;
            case 'paystack':
                $resp = $paymentService->payUsingPaystackOnMobile($order, $paymentGatewayOption);
                break;
        }
        return response()->json($resp);
    }

    public function confirmTransaction($order): JsonResponse
    {
        $order = Order::query()
            ->where('slug', $order)
            ->with(['items', 'items.product', 'shippingDetails', 'shippingOption', 'user'])
            ->first();

        if (!$order) {
            return response()->json(['message' => 'Order not found.'], 404);
        }

        if ($order->status === OrderStatusEnum::Paid) {
            return response()->json(['message' => 'Order has been paid for']);
        }

        $payment_transaction = $order->payments()
            ->where('platform', 'mobile')
            ->latest()
            ->first();

        if (!$payment_transaction) {
            return response()->json(['message' => 'Payment transaction not found on this order.'], 404);
        }

        $payment_gateway_option_id = $payment_transaction?->payment_gateway_option_id;
        if (!$payment_gateway_option_id) {
            return response()->json(['message' => 'Payment gateway option not found on this order.'], 404);
        }

        $paymentGatewayOPtion = PaymentGatewayOption::query()->find($payment_gateway_option_id);
        if (!$paymentGatewayOPtion) {
            return response()->json(['message' => 'Payment gateway option not found.'], 404);
        }

        $paymentService = new PaymentIntegration();
        switch (strtolower($paymentGatewayOPtion->name)) {
            case 'stripe':
                return $paymentService->confirmStripeMobileTransaction($order, $payment_transaction);
            case 'paystack':
                return $paymentService->confirmPaystackMobileTransaction($order, $payment_transaction);
            default:
                return response()->json(['message' => 'Payment gateway option not found.', 'error' => true], 404);
        }
    }

    public function cancelPayment($order): JsonResponse
    {
        $order = Order::query()
            ->where('slug', $order)
            ->with(['items', 'items.product', 'shippingDetails', 'shippingOption', 'user'])
            ->first();

        if (!$order) {
            return response()->json(['message' => 'Order not found.'], 404);
        }

        if ($order->status === OrderStatusEnum::Paid) {
            return response()->json(['message' => 'Order has been paid for']);
        }

        $payment_transaction = $order->payments()
            ->where('platform', 'mobile')
            ->latest()
            ->first();

        if (!$payment_transaction) {
            return response()->json(['message' => 'Payment transaction not found on this order.'], 404);
        }

        $payment_gateway_option_id = $payment_transaction?->payment_gateway_option_id;
        if (!$payment_gateway_option_id) {
            return response()->json(['message' => 'Payment gateway option not found on this order.'], 404);
        }

        $paymentGatewayOPtion = PaymentGatewayOption::query()->find($payment_gateway_option_id);
        if (!$paymentGatewayOPtion) {
            return response()->json(['message' => 'Payment gateway option not found.'], 404);
        }

        $paymentService = new PaymentIntegration();
        switch (strtolower($paymentGatewayOPtion->name)) {
            case 'stripe':
                return $paymentService->cancelStripeMobilePayment($payment_transaction);
            case 'paystack':
                return $paymentService->cancelPaystackMobilePayment($payment_transaction);
            default:
                return response()->json(['message' => 'Payment gateway option not found.', 'error' => true], 404);
        }
    }
}
