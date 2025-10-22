<?php

namespace App\Services;

use App\Enums\OrderStatusEnum;
use App\Http\Requests\GuestStoreOrderRequest;
use App\Http\Requests\GuestUpdateOrderRequest;
use App\Models\Order;
use App\Models\OrderItem;
use App\Models\User;
use App\Notifications\GiftCardAppliedToOrderNotification;
use App\Notifications\GuestOrderProcessedNotification;
use App\Notifications\OrderCreatedNotification;
use App\Notifications\OrderCancelledNotification;
use App\Notifications\OrderDeliveredNotification;
use App\Notifications\OrderShippedNotification;
use App\Services\Admin\ProductTagActionService;
use App\Traits\CurrencyTrait;
use App\Traits\OrderTrait;
use Exception;
use Illuminate\Support\Facades\DB;
use Illuminate\Support\Facades\Notification;
use Illuminate\Support\Str;

class OrderService
{
    use CurrencyTrait;
    use OrderTrait;

    /**
     * @throws Exception
     */
    public function create(GuestStoreOrderRequest $request): Order
    {
        $cart = $request->input('cart');
        $sessionId = $request->input('session_id', session()->getId());
        $userDetails = $request->input('user_details');

        $cartService = new CartService();

        if ($cart) {
            $cart = $cartService->findByIdOrUuid($cart, $sessionId);
            if (!$cart) {
                throw new Exception('Cart not found');
            }
        }  else {
            throw new Exception('You should add products to the cart');
        }
//        else {
//            $cartItems = $request->input('cart_items');
//            if (empty($cartItems)) {
//                throw new Exception('Cart Items cannot be empty');
//            }
//            $cart = $cartService->addManyToCart($cartItems, $sessionId);
//        }
        $cart->load(['items', 'items.product', 'items.variation']);
        $productTagsService = new ProductTagActionService();
        $totalDiscount = $productTagsService->applyTagActionsToEachItems($cart);

        if (Order::query()->where('cart_id', $cart->id)->exists()) {
            return self::update(Order::where('cart_id', $cart->id)->first(), $request, $totalDiscount);
        }

        $shippingOption = $request->input('shipping_option');
        if ($shippingOption) {
            $shippingOptionService = new ShippingOptionService();
            $shippingOption = $shippingOptionService->findByIdOrUuid($request->input('shipping_option'));
            if (!$shippingOption) {
                throw new Exception('Shipping Option not found');
            }
        }

        $shippingAddress = $request->input('shipping_address');
        $shippingAddressArray = [];
        $shippingAddressArray['address_line1'] = $shippingAddress['address_line1'];
        $shippingAddressArray['address_line2'] = $shippingAddress['address_line2'];
        $shippingAddressArray['city'] = $shippingAddress['city'];
        $shippingAddressArray['state'] = $shippingAddress['state'];
        $shippingAddressArray['country'] = $shippingAddress['country'];
        $shippingAddressArray['postal_code'] = $shippingAddress['postal_code'];
        $shippingAddressArray['landmark'] = $shippingAddress['landmark'];
        $shippingAddressArray['additional_info'] = $shippingAddress['additional_info'];

        return DB::transaction(function () use ($cart, $shippingOption, $shippingAddressArray, $userDetails, $totalDiscount) {
            $user = User::query()->where('email', $userDetails['email'])->first();
            if (!$user) {
                $user = User::query()->create([
                    'first_name' => $userDetails['first_name'],
                    'last_name' => $userDetails['last_name'],
                    'email' => $userDetails['email'],
                    'phone_number' => $userDetails['phone_number'],
                    'house_number' => $shippingAddressArray['address_line2'],
                    'street' => $shippingAddressArray['address_line1'],
                    'city' => $shippingAddressArray['city'],
                    'country' => $shippingAddressArray['country'],
                    'usertype' => 'guest',
                ]);
                $user->refresh();
            }

            $shippingDetailService = new ShippingDetailsService();
            //TODO calculate shipping cost
            $shippingOptionId = null;
            $convertedShippingCost = 0;
            if (!is_null($shippingOption)) {
                list($rate, $convertedShippingCost) = $this->getConvertedPrice($cart->currency, $shippingOption->currency, $shippingOption->price);
                $shippingOptionId = $shippingOption->id;
            }

            $order = self::saveNewOrder($user->id, $cart->total_price, $shippingOptionId,
                $convertedShippingCost, $cart->items->first()->currency, $totalDiscount, $cart->id);

            $shippingAddressArray['shipping_cost'] = $convertedShippingCost;
            $shippingAddressArray['shipping_cost_currency'] = $cart->items->first()->currency;
            $shippingAddressArray['order_id'] = $order->id;

            foreach ($cart->items as $cartItem) {
                $order_item = OrderItem::query()->create([
                    'product_id' => $cartItem->product_id,
                    'variation_id' => $cartItem->variation_id,
                    'quantity' => $cartItem->quantity,
                    'currency' => $cartItem->currency,
                    'price' => $cartItem->price,
                    'order_id' => $order->id,
                ]);
                $order_item->refresh();
                $trackingCode = !is_null($shippingOption) ? $shippingOption->code : "PTHZ";
                $shippingAddressArray['order_item_id'] = $order_item->id;
                $shippingAddressArray['tracking_number'] = self::generateTrackingNumber($trackingCode, 10);
                //TODO calculate estimated delivery time
                //TODO calculate delivery date
                $shippingDetailService->create($shippingAddressArray);
            }

            $order->load(['items', 'items.product', 'items.variation']);
            self::orderMailer(OrderStatusEnum::Created->value, $order, $user->email, $user->first_name . ' ' . $user->last_name);
            return $order;
        });
    }

    /**
     * @throws Exception
     */
    public function update(Order $order, GuestStoreOrderRequest|GuestUpdateOrderRequest $request, $totalDiscount = 0): Order
    {
        $cart = $request->input('cart');
        $sessionId = $request->input('session_id', session()->getId());

        $cartService = new CartService();

        if ($cart) {
            $cart = $cartService->findByIdOrUuid($cart, $sessionId);
            if (!$cart) {
                throw new Exception('Cart not found');
            }
        }

        $cart->load(['items', 'items.product', 'items.variation']);
        $shippingOptionService = new ShippingOptionService();
        $shippingOption = $shippingOptionService->findByIdOrUuid($request->input('shipping_option'));
        if (!$shippingOption) {
            throw new Exception('Shipping Option not found');
        }

        if (!empty($request->input('shipping_details'))) {
            $shippingDetailService = new ShippingDetailsService();
            $shippingDetail = $shippingDetailService->findByOrderId($order->id);
            if ($shippingDetail) {
                $shippingDetailService->update($shippingDetail, $request->input('shipping_details'));
            }
        }

        if (!empty($request->input('user_details'))) {
            $userDetails = $request->input('user_details');
            $user = User::query()->where('email', $userDetails['email'])->first();
            $user->update([
                'first_name' => $userDetails['first_name'] ?? $user->first_name,
                'last_name' => $userDetails['last_name'] ?? $user->last_name,
                'phone_number' => $userDetails['phone_number'] ?? $user->phone_number,
            ]);
        } else {
            $user = $order->user;
        }
        //TODO calculate shipping cost
        DB::transaction(function () use ($order, $shippingOption, $cart, $request, $totalDiscount) {
            list($rate, $convertedShippingCost) = $this->getConvertedPrice($cart->currency, $shippingOption->currency, $shippingOption->price);
            $order->update([
                'init_sub_total' => $cart->total_price,
                'sub_total' => $cart->total_price - $totalDiscount,
                'discount_amount' => $totalDiscount,
                'shipping_cost' => $convertedShippingCost,
                'total_price' => ($cart->total_price - $totalDiscount) + $convertedShippingCost,
                'shipping_option_id' => $shippingOption->id,
            ]);

            OrderItem::query()->where('order_id', $order->id)->delete();
            $shippingDetailService = new ShippingDetailsService();
            $shippingDetail = $shippingDetailService->findByOrderId($order->id);
            $shippingDetailsArray = [];
            if ($shippingDetail->isNotEmpty()) {
                $shippingDetailsArray = $shippingDetail->first()->toArray();
                unset($shippingDetailsArray['id'], $shippingDetailsArray['created_at'], $shippingDetailsArray['updated_at']);
                $shippingAddressArray['shipping_cost'] = $convertedShippingCost;
                $shippingAddressArray['shipping_cost_currency'] = $cart->items->first()->currency;
                $shippingDetail->delete();
            }

            foreach ($cart->items as $cartItem) {
                $order_item = OrderItem::query()->create([
                    'product_id' => $cartItem->product_id,
                    'variation_id' => $cartItem->variation_id,
                    'quantity' => $cartItem->quantity,
                    'price' => $cartItem->price,
                    'order_id' => $order->id,
                    'created_at' => now(),
                    'updated_at' => now(),
                ]);
                $order_item->refresh();

                if (!empty($shippingDetailsArray)) {
                    $shippingAddressArray['order_item_id'] = $order_item->id;
                    $shippingAddressArray['tracking_number'] = self::generateTrackingNumber($shippingOption->code, 10);
                    //TODO calculate estimated delivery time
                    //TODO calculate delivery date
                    $shippingDetailService->create($shippingAddressArray);
                }
            }
        });
        $order->refresh();
        $order->load(['items', 'items.product', 'items.variation', 'user']);
        self::orderMailer($order->status, $order, $user->email, $user->first_name . ' ' . $user->last_name);
        return $order;
    }

    /**
     * @throws Exception
     */
    public function findByIdOrUuid($orderId, $email)
    {
        $user = User::query()->where('email', $email)->first();
        if (!$user) {
            throw new Exception('Your email does not exist on our platform');
        }
        return Order::query()->where('user_id', $user->id)
            ->where('slug', $orderId)
            ->with(['items', 'items.product', 'items.variation', 'shippingDetails', 'shippingOption', 'user'])
            ->first();
    }

    /**
     * @throws Exception
     */
    public function getAll($request): object
    {
        $perPage = $request->input('per_page', 15);
        $email = $request->input('email');
        $status = $request->input('status');
        $search = $request->input('search');

        $query = Order::query()->whereHas('user', function ($query) use ($email) {
            $query->where('email', $email);
        });

        if ($status) {
            $query->where('status', $status);
        }

        if ($search) {
            $query->where('order_number', 'like', '%' . $search . '%');
        }

        return $query->with(['items:order_id,product_id,variation_id,quantity,price', 'items.product:slug,name', 'items.variation:id,slug,color,size,price', 'user'])
            ->paginate($perPage);
    }

    /**
     * @throws Exception
     */
    // public function cancelAnOrder(Order $order): Order
    // {
    //     if ($order->status == OrderStatusEnum::Cancelled) {
    //         throw new Exception('Order has been cancelled already');
    //     }
    //     if ($order->status == OrderStatusEnum::Completed) {
    //         throw new Exception('Order has been delivered already');
    //     }
    //     if ($order->status == OrderStatusEnum::Shipped) {
    //         throw new Exception('Order has been shipped already');
    //     }
    //     if ($order->status == OrderStatusEnum::Returned) {
    //         throw new Exception('Order has been returned already');
    //     }
    //     //TODO: Other cancel process should come here
    //     $order->update([
    //         'status' => OrderStatusEnum::Cancelled,
    //     ]);
    //     $order->refresh();
    //     $order->load(['items', 'items.product:id,name', 'user']);
    //     self::orderMailer(OrderStatusEnum::Cancelled->value, $order, $order->user->email, $order->user->first_name . ' ' . $order->user->last_name);
    //     return $order;
    // }
    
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

    // Update the status and log the change
    $status = OrderStatusEnum::Cancelled;
    $statusLog = $order->status_update_date ?? [];
    $statusLog[] = [
        'status' => $status->value,
        'updated_at' => now()->toDateTimeString(),
    ];

    $order->update([
        'status' => $status,
        'status_update_date' => $statusLog,
    ]);

    $order->refresh();
    $order->load(['items', 'items.product:id,name', 'user']);

    self::orderMailer(
        $status->value, 
        $order, 
        $order->user->email, 
        $order->user->first_name . ' ' . $order->user->last_name
    );

    return $order;
}


    /**
     * @throws Exception
     */
    public function applyGiftCardToOrder(Order $order, $request): Order
    {
        $code = $request->input('code');
        $email = $request->input('email');

        $giftCardService = new GiftCardService();
        $giftCards = $giftCardService->getReceivedGiftCards($email, $code);
        if (empty($giftCards)) {
            throw new Exception('Gift cards not found.');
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
        if (is_null($code)) {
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
        } else {
            if ($giftCards->balance > ($orderOffsetAmount - $subtractedGiftCardAmount)) {
                $giftCards->balance -= $orderOffsetAmount - $subtractedGiftCardAmount;
            } else {
                $giftCards->balance = 0;
            }
            $giftCards->save();
        }

        $newOrderTotalPrice = $order->total_price - $orderOffsetAmount;
        $order->update([
            'gift_card_amount' => $orderOffsetAmount,
            'total_price' => $newOrderTotalPrice
        ]);
        $order->refresh();
        $order->load(['items', 'items.product:id,name', 'user']);
        Notification::route('mail', [
            $email => "Buyer"
        ])->notify(new GiftCardAppliedToOrderNotification($order, "Buyer"));
        return $order;
    }

    public function listByItemsDetails($request, $userId = null): object
    {
        $perPage = $request->input('per_page', 15);
        $userId = !is_null($userId) ? $userId : request()->user['id'];
        return $this->getOrderItemsDetail($perPage,$userId);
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


    private static function saveNewOrder($userId, $totalPrice, $shippingOptionId, $shippingCost, $currency, $totalDiscount = 0, $cartId = null): Order
    {
        $order = Order::create([
            'slug' => Str::uuid(),
            'user_id' => $userId,
            'order_number' => self::generateOrderNumber(),
            'init_sub_total' => $totalPrice,
            'sub_total' => $totalPrice - $totalDiscount,
            'discount_amount' => $totalDiscount,
            'shipping_cost' => $shippingCost,
            'total_price' => ($totalPrice - $totalDiscount) + $shippingCost,
            'shipping_option_id' => $shippingOptionId,
            'status' => 'processing',
            'cart_id' => $cartId,
            'currency' => $currency,
        ]);
        
        $order->appendStatusLog(OrderStatusEnum::Processing->value);
        
        return $order->refresh();
    }

    private function orderMailer($status, $order, $email, $name): void
    {
        if ($status == OrderStatusEnum::Processing->value) {
            Notification::route('mail', [
                $email => $name,
            ])->notify(new GuestOrderProcessedNotification($order, $name, $email));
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
