<?php

namespace App\Services\Admin;

use App\Enums\OrderStatusEnum;
use App\Http\Requests\UpdateOrderStatusRequest;
use App\Models\Order;
use App\Notifications\GiftCardAppliedToOrderNotification;
use App\Notifications\OrderCancelledNotification;
use App\Notifications\OrderDeliveredNotification;
use App\Notifications\OrderProcessedNotification;
use App\Notifications\OrderShippedNotification;
use App\Services\GiftCardService;
use Exception;
use Illuminate\Support\Facades\Notification;
use Illuminate\Support\Str;

class AdminOrderService
{
    public function findByIdOrUuid($orderId)
    {
        return Order::query()->where('id', $orderId)
            ->orWhere('slug', $orderId)
            ->with(['items', 'items.product', 'shippingDetails', 'shippingOption', 'user', 'buyerIdentities'])
            ->first();
    }

    public function delete(Order $order): void
    {
        $order->delete();
    }

    /**
     * @throws Exception
     */
    public function updateOrderStatus(UpdateOrderStatusRequest $request, Order $order): Order
    {
        $order->update([
            'status' => $request->input('status', $order->status),
        ]);
        $order->refresh();
        $order->load(['items', 'items.product:id,name', 'user']);
        self::orderMailer($request->input('status'), $order, $order->user->email, $order->user->first_name . ' ' . $order->user->last_name);
        return $order;
    }

    public function getAll(int $perPage = 15): object
    {
        $query = Order::query();
        if (request()->has('status')) {
            $query->where('status', request()->input('status'));
        }
        if (request()->has('search')) {
            $query->where('order_number', 'like', '%' . request()->input('search') . '%');
        }
            return $query->with(['items:order_id,product_id,quantity,price', 'items.product:slug,name', 'user', 'shippingDetails'])
            ->paginate($perPage);
    }

    /**
     * @throws Exception
     */
    public function cancelAnOrder(Order $order): Order
    {
        if ($order->status == OrderStatusEnum::Cancelled) {
            throw new Exception('Order has been cancelled already');
        }
        if ($order->status == OrderStatusEnum::Completed) {
            throw new Exception('Order has been delivered already');
        }
        if ($order->status == OrderStatusEnum::Shipped) {
            throw new Exception('Order has been shipped already');
        }
        if ($order->status == OrderStatusEnum::Returned) {
            throw new Exception('Order has been returned already');
        }

        //TODO: Other cancel process should come here
        $order->update([
            'status' => OrderStatusEnum::Cancelled,
        ]);
        $order->refresh();
        $order->load(['items', 'items.product:id,name', 'user']);
        self::orderMailer(OrderStatusEnum::Cancelled->value, $order, $order->user->email, $order->user->first_name . ' ' . $order->user->last_name);
        return $order;
    }

    /**
     * @throws Exception
     */
    public function applyGiftCardToOrder(Order $order): Order
    {
        $giftCardService = new GiftCardService();
        $giftCards = $giftCardService->getReceivedGiftCards();
        if (empty($giftCards)) {
            throw new Exception('No gift card found, please add a gift card first.');
        }
        $giftCardsAmount = $giftCards->sum('balance');
        if ($giftCardsAmount <= 0) {
            throw new Exception('Gift card balance is not enough');
        }
        if ($giftCardsAmount > $order->total_price) {
            $orderOffsetAmount = $order->total_price;
        } else {
            $orderOffsetAmount = $giftCardsAmount;
        }
        $subtractedGiftCardAmount = 0;
        foreach ($giftCards as $giftCard) {
            if ($subtractedGiftCardAmount >= $orderOffsetAmount) {
                break;
            }
            if ($giftCard->balance > ($orderOffsetAmount - $subtractedGiftCardAmount)) {
                $giftCard->balance -= $orderOffsetAmount - $subtractedGiftCardAmount;
                $giftCard->save();
                $subtractedGiftCardAmount += ($orderOffsetAmount - $subtractedGiftCardAmount);
            } else {
                $giftCard->balance = 0;
                $giftCard->save();
                $subtractedGiftCardAmount += $giftCard->balance;
            }
        }
        $newOrderTotalPrice = $order->total_price - $orderOffsetAmount;
        $order->update([
            'gift_card_amount' => $orderOffsetAmount,
            'total_price' => $newOrderTotalPrice
        ]);
        $order->refresh();
        $order->load(['items', 'items.product:id,name']);
        $name = request()->user['first_name'] . ' ' . request()->user['last_name'];
        Notification::route('mail', [
            request()->user['email'] => $name
        ])->notify(new GiftCardAppliedToOrderNotification($order, $name));
        return $order;
    }

    private static function generateOrderNumber($prefix = 'O-'): string
    {
        $timestamp = now()->format('ymdHis');
        $randomString = Str::upper(Str::random(4));
        return $prefix . $timestamp . $randomString;
    }

    private function generateTrackingNumber($prefix = 'SHIP', $length = 6): string
    {
        $timestamp = now()->format('YmdHisv');
        $randomString = strtoupper(Str::random($length));
        return $prefix . $timestamp . $randomString;
    }


    private static function saveNewOrder($userId, $totalPrice, $shippingOptionId, $shippingCost, $cartId = null): Order
    {
        $order = Order::create([
            'slug' => Str::uuid(),
            'user_id' => $userId,
            'order_number' => self::generateOrderNumber(),
            'sub_total' => $totalPrice,
            'shipping_cost' => $shippingCost,
            'total_price' => $totalPrice + $shippingCost,
            'shipping_option_id' => $shippingOptionId,
            'status' => 'processing',
            'cart_id' => $cartId,
        ]);
        return $order->refresh();
    }

    private function orderMailer($status, $order, $email, $name): void
    {
        if ($status == OrderStatusEnum::Processing->value) {
            Notification::route('mail', [
                $email => $name,
            ])->notify(new OrderProcessedNotification($order, $name));
        } elseif ($status == OrderStatusEnum::Completed->value) {
            Notification::route('mail', [
                $email => $name,
            ])->notify(new OrderDeliveredNotification($order, $name));
        } elseif ($status == OrderStatusEnum::Shipped->value) {
            Notification::route('mail', [
                $email => $name,
            ])->notify(new OrderShippedNotification($order, $name));
        } elseif ($status == OrderStatusEnum::Cancelled->value) {
            Notification::route('mail', [
                $email => $name,
            ])->notify(new OrderCancelledNotification($order, $name));
        }
    }
}
