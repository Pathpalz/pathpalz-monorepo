<?php

namespace App\Services;

use App\Enums\OrderStatusEnum;
use App\Http\Requests\StoreOrderRequest;
use App\Http\Requests\UpdateOrderRequest;
use App\Models\GiftCardActivity;
use App\Models\GiftCardUser;
use App\Models\Order;
use App\Models\OrderItem;
use App\Models\User;
use App\Models\ShippingAddress;
use App\Notifications\GiftCardAppliedToOrderNotification;
use App\Notifications\OrderCancelledNotification;
use App\Notifications\OrderDeliveredNotification;
use App\Notifications\OrderProcessedNotification;
use App\Notifications\OrderShippedNotification;
use App\Notifications\OrderCreatedNotification;
use App\Providers\OrderPaid;
use App\Traits\CartTrait;
use App\Traits\CurrencyTrait;
use App\Traits\DBQueryTrait;
use App\Traits\GetAuthUserProfileTrait;
use App\Traits\OrderTrait;
use Exception;
use Illuminate\Support\Facades\DB;
use Illuminate\Support\Facades\Notification;
use Illuminate\Support\Str;
use Illuminate\Support\Facades\Log;

class UserOrderService
{
    use GetAuthUserProfileTrait;
    use DBQueryTrait;
    use CurrencyTrait;
    use OrderTrait;
    use CartTrait;

//     /**
//      * @throws Exception
//      */
//     public function create(StoreOrderRequest $request): Order
//     {
//         $cart = $request->input('cart');
//         $cartService = new UserCartService();


//         if ($cart) {
//             $cart = $cartService->findByIdOrUuid($cart);
//         } else {
//             throw new Exception('You should add products to the cart');
//         }
// //        else {
// //            $cartItems = $request->input('cart_items');
// //            if (empty($cartItems)) {
// //                throw new Exception('Cart Items cannot be empty');
// //            }
// //            $cart = $cartService->addManyToCart($cartItems);
// //        }

//         $cart->load(['items', 'items.product', 'items.variation', 'items.giftCardOrder']);
//       // $cart->load(['items', 'items.product', 'items.variation', 'items.giftCardOrder']);

//         Log::info('Cart with loaded items', [
//             'cart_id' => $cart->id,
//             'slug'    => $cart->slug,
//             'items'   => $cart->items ? $cart->items->toArray() : null
//         ]);

        
//         $cart->items->each(function ($item) {
//             if (!is_null($item->product_id)) {
//                 if ($item->product->qty > $item->quantity) {
//                     $item->in_stock = true;
//                 } else {
//                     $item->in_stock = false;
//                 }
//             }
//         });
//         $currency = $cart->items->first()->currency;
//         $totalDiscount = $cart->items->where('in_stock', '=', true)->sum('discount_amount');
//         $subPrice = $cart->items->where('in_stock', '=', true)->sum('price');
//         $totalPrice = $subPrice - $totalDiscount;

//         $slug = Str::uuid();
//         $order_number = null;
//         $gift_card_id = null;
//         if (Order::query()->where('cart_id', $cart->id)->exists()) {
//             $order = Order::query()->where('cart_id', $cart->id)->first();
//             $slug = $order->slug;
//             $order_number = $order->order_number;
//             $gift_card_id = $order->gift_card_id;
//             $order->delete();
//         }

//         $shippingOption = $request->input('shipping_option');
//         if ($shippingOption) {
//             $shippingOptionService = new ShippingOptionService();
//             $shippingOption = $shippingOptionService->findByIdOrUuid($request->input('shipping_option'));
//             if (!$shippingOption) {
//                 throw new Exception('Shipping Option not found');
//             }
//         }

//         $shippingAddressService = new ShippingAddressService();
//         $shippingAddress = $shippingAddressService->findByIdOrUuid($request->input('shipping_address'));
//         if (!$shippingAddress) {
//             throw new Exception('Shipping Address not found');
//         }


//         return DB::transaction(function () use ($cart, $shippingOption, $shippingAddress, $totalPrice, $currency,
//             $totalDiscount, $slug, $order_number, $gift_card_id)
//         {
//             $user = User::query()->find(request()->user['id']);
//             $shippingDetailService = new ShippingDetailsService();
//             //TODO calculate shipping cost
//             $shippingOptionId = null;
//             $convertedShippingCost = 0;
//             if (!is_null($shippingOption)) {
//                 list($rate, $convertedShippingCost) = $this->getConvertedPrice($currency, $shippingOption->currency, $shippingOption->price);
//                 $shippingOptionId = $shippingOption->id;
//             }
//             $order = self::saveNewOrder(
//                     request()->user['id'], 
//                     $totalPrice, 
//                     $shippingOptionId,  
//                     $convertedShippingCost,
//                     $currency, 
//                     $slug, 
//                     $order_number, 
//                     $gift_card_id,   // gift card first
//                     $cart->vat,      // vat next
//                     $totalDiscount, 
//                     $cart->id, 
//                     $shippingAddress->id
//                 );


//             foreach ($cart->items as $cartItem) {
//                 if (!$cartItem->in_stock) {
//                     $cartItem->delete();
//                     continue;
//                 }

//                 $order_item = OrderItem::query()->create([
//                     'product_id' => $cartItem->product_id,
//                     'variation_id' => $cartItem->variation_id,
//                     'gift_card_order_id' => $cartItem->gift_card_order_id,
//                     'quantity' => $cartItem->quantity,
//                     'currency' => $cartItem->currency,
//                     'price' => $cartItem->price,
//                     'rate' => $cartItem->rate,
//                     'order_id' => $order->id,
//                     'discounted_amount' => $cartItem->discounted_amount,
//                 ]);
//                 $order_item->refresh();
//                 $trackingCode = !is_null($shippingOption) ? $shippingOption->code : "PTHZ";

//                 $data = $shippingAddress->toArray();
//                 $data['order_id'] = $order->id;
//                 $data['order_item_id'] = $order_item->id;
//                 $data['shipping_cost'] = $convertedShippingCost;
//                 $data['shipping_cost_currency'] = $currency;
//                 $data['tracking_number'] = self::generateTrackingNumber($trackingCode, 10);
//                 $shippingDetailService->create($data);
//             }

//             $cart->update(['total_price' => $totalPrice]);
//             $order->refresh()->load([
//                 'items',
//                 'items.product',
//                 'items.variation',
//                 'items.giftCardOrder.giftCard'
//             ]);
            
//           Log::info('Order created with items', [
//                 'order' => $order->toArray()
//             ]);
//             $this->calculateOrderVat($order);
//             self::orderMailer(OrderStatusEnum::Created->value, $order, $user->email, $user->first_name . ' ' . $user->last_name);
//             return $order;
//         });
//     }

/**
 * @throws Exception
 */
public function create(StoreOrderRequest $request): Order
{
    $cartId = $request->input('cart');
    $cartService = new UserCartService();

    if (!$cartId) {
        throw new Exception('You should add products to the cart');
    }

    $cart = $cartService->findByIdOrUuid($cartId);

    if (!$cart) {
        throw new Exception('Cart not found');
    }

    // Load cart items with relations
    $cart->load(['items', 'items.product', 'items.variation', 'items.giftCardOrder.giftCard']);

    Log::info('Cart with loaded items', [
        'cart_id' => $cart->id,
        'slug' => $cart->slug,
        'items' => $cart->items ? $cart->items->toArray() : []
    ]);

    // Mark items in stock
    $cart->items->each(function ($item) {
        if ($item->product_id && $item->product) {
            $item->in_stock = $item->product->qty >= $item->quantity;
        } else {
            $item->in_stock = false;
        }
    });

    if ($cart->items->where('in_stock', true)->isEmpty()) {
        throw new Exception('No items in stock to create order');
    }

    $currency = $cart->items->first()->currency;
    $totalDiscount = $cart->items->where('in_stock', true)->sum('discount_amount');
    $subPrice = $cart->items->where('in_stock', true)->sum('price');
    $totalPrice = $subPrice - $totalDiscount;

    $slug = Str::uuid();
    $order_number = null;
    $gift_card_id = null;

    // Remove previous order for this cart if exists
    if ($existingOrder = Order::query()->where('cart_id', $cart->id)->first()) {
        $slug = $existingOrder->slug;
        $order_number = $existingOrder->order_number;
        $gift_card_id = $existingOrder->gift_card_id;
        $existingOrder->delete();
    }

    $shippingOption = $request->input('shipping_option');
    if ($shippingOption) {
        $shippingOptionService = new ShippingOptionService();
        $shippingOption = $shippingOptionService->findByIdOrUuid($shippingOption);
        if (!$shippingOption) {
            throw new Exception('Shipping Option not found');
        }
    }

    $shippingAddressService = new ShippingAddressService();
    $shippingAddress = $shippingAddressService->findByIdOrUuid($request->input('shipping_address'));
    if (!$shippingAddress) {
        throw new Exception('Shipping Address not found');
    }

    return DB::transaction(function () use ($cart, $shippingOption, $shippingAddress, $totalPrice, $currency, $totalDiscount, $slug, $order_number, $gift_card_id) {

        $user = User::query()->find(request()->user['id']);
        $shippingDetailService = new ShippingDetailsService();

        $shippingOptionId = null;
        $convertedShippingCost = 0;

        if ($shippingOption) {
            list($rate, $convertedShippingCost) = $this->getConvertedPrice($currency, $shippingOption->currency, $shippingOption->price);
            $shippingOptionId = $shippingOption->id;
        }

        // Create order first
        $order = self::saveNewOrder(
            $user->id,
            $totalPrice,
            $shippingOptionId,
            $convertedShippingCost,
            $currency,
            $slug,
            $order_number,
            $gift_card_id,
            $cart->vat,
            $totalDiscount,
            $cart->id,
            $shippingAddress->id
        );

        // Create order items
        foreach ($cart->items as $cartItem) {
            if (!$cartItem->in_stock) {
                $cartItem->delete();
                continue;
            }

            $orderItem = OrderItem::query()->create([
                'product_id' => $cartItem->product_id,
                'variation_id' => $cartItem->variation_id,
                'gift_card_order_id' => $cartItem->gift_card_order_id,
                'quantity' => $cartItem->quantity,
                'currency' => $cartItem->currency,
                'price' => $cartItem->price,
                'rate' => $cartItem->rate,
                'order_id' => $order->id,
                'discounted_amount' => $cartItem->discounted_amount,
            ]);

            $trackingCode = $shippingOption ? $shippingOption->code : 'PTHZ';

            $data = $shippingAddress->toArray();
            $data['order_id'] = $order->id;
            $data['order_item_id'] = $orderItem->id;
            $data['shipping_cost'] = $convertedShippingCost;
            $data['shipping_cost_currency'] = $currency;
            $data['tracking_number'] = self::generateTrackingNumber($trackingCode, 10);

            $shippingDetailService->create($data);
        }

        $cart->update(['total_price' => $totalPrice]);

        // Reload order with items and relations
        $order->refresh()->load([
            'items',
            'items.product',
            'items.variation',
            'items.giftCardOrder.giftCard'
        ]);
            Log::info('Order created with items', [
                'order_id' => $order->id,
                'items_count' => $order->items()->count()
            ]);

        // Calculate VAT after items exist
       // $this->calculateOrderVat($order);
       $this->calculateOrderVat($order, $order->items);

        self::orderMailer(OrderStatusEnum::Created->value, $order, $user->email, $user->first_name . ' ' . $user->last_name);

        return $order;
    });
}


public function createcc(StoreOrderRequest $request): Order
{
    Log::info('Incoming create order request', $request->all());

    // 1. Get the cart
    $cartService = new UserCartService();
    $cart = $cartService->findByIdOrUuid($request->input('cart'));
    if (!$cart) {
        throw new Exception('Cart not found');
    }

    $cart->load(['items', 'items.product', 'items.variation', 'items.giftCardOrder']);

    // 2. Check stock for each cart item
    $cart->items->each(function ($item) {
        if (!is_null($item->product_id)) {
            $item->in_stock = $item->product->qty >= $item->quantity;
        }
    });

    $currency = $cart->items->first()->currency;

    // 3. Extract selected items from request
    $selectedItems = collect($request->input('items'))
        ->map(function ($item) use ($cart) {
            $cartItem = $cart->items->firstWhere('product_id', $item['product_id']);
            if (!$cartItem) return null;

            // Use requested quantity
            $cartItem->quantity = $item['quantity'] ?? $cartItem->quantity;
            return $cartItem;
        })
        ->filter()
        ->values();

    if ($selectedItems->isEmpty()) {
        throw new Exception('No valid items found to create the order');
    }

    // 4. Calculate totals for selected items only
    $totalDiscount = $selectedItems->where('in_stock', true)->sum('discount_amount');
    $subPrice = $selectedItems->where('in_stock', true)->sum('price');
    $totalPrice = $subPrice - $totalDiscount;

    $slug = Str::uuid();
    $order_number = null;
    $gift_card_id = null;

    // 5. Check if cart already has an order
    if (Order::query()->where('cart_id', $cart->id)->exists()) {
        $order = Order::query()->where('cart_id', $cart->id)->first();
        $slug = $order->slug;
        $order_number = $order->order_number;
        $gift_card_id = $order->gift_card_id;
        $order->delete();
    }

    // 6. Get shipping option and address
    $shippingOption = null;
    if ($request->filled('shipping_option')) {
        $shippingOptionService = new ShippingOptionService();
        $shippingOption = $shippingOptionService->findByIdOrUuid($request->input('shipping_option'));
        if (!$shippingOption) throw new Exception('Shipping Option not found');
    }

    $shippingAddressService = new ShippingAddressService();
    $shippingAddress = $shippingAddressService->findByIdOrUuid($request->input('shipping_address'));
    if (!$shippingAddress) throw new Exception('Shipping Address not found');

    // 7. Create order in a transaction
    return DB::transaction(function () use (
        $cart, $shippingOption, $shippingAddress, $totalPrice, $currency,
        $totalDiscount, $slug, $order_number, $gift_card_id, $selectedItems
    ) {
        $user = User::find(request()->user['id']);
        $shippingDetailService = new ShippingDetailsService();

        $shippingOptionId = null;
        $convertedShippingCost = 0;

        if (!is_null($shippingOption)) {
            [$rate, $convertedShippingCost] = $this->getConvertedPrice(
                $currency, $shippingOption->currency, $shippingOption->price
            );
            $shippingOptionId = $shippingOption->id;
        }

        // Save new order with selected items only
              $order = self::saveNewOrder(
            request()->user['id'],
            $totalPrice,
            $shippingOptionId,
            $convertedShippingCost,
            $currency,
            $slug,
            $order_number,
            $gift_card_id,
            $totalDiscount,
            $cart->id,
            $shippingAddress->id,
            $selectedItems->map(function ($item) {
                return [
                    'product_id' => $item->product_id,
                    'variation_id' => $item->variation_id,
                    'gift_card_order_id' => $item->gift_card_order_id,
                    'quantity' => $item->quantity,
                    'currency' => $item->currency,
                    'price' => $item->price,
                    'rate' => $item->rate,
                    'discounted_amount' => $item->discounted_amount,
                ];
            })->toArray()
        );

        // Create OrderItem & shipping details only for selected items
        foreach ($selectedItems as $cartItem) {
            if (!$cartItem->in_stock) continue;

            $order_item = OrderItem::create([
                'product_id' => $cartItem->product_id,
                'variation_id' => $cartItem->variation_id,
                'gift_card_order_id' => $cartItem->gift_card_order_id,
                'quantity' => $cartItem->quantity,
                'currency' => $cartItem->currency,
                'price' => $cartItem->price,
                'rate' => $cartItem->rate,
                'order_id' => $order->id,
                'discounted_amount' => $cartItem->discounted_amount,
            ]);

            $trackingCode = $shippingOption ? $shippingOption->code : "PTHZ";
            $data = $shippingAddress->toArray();
            $data['order_id'] = $order->id;
            $data['order_item_id'] = $order_item->id;
            $data['shipping_cost'] = $convertedShippingCost;
            $data['shipping_cost_currency'] = $currency;
            $data['tracking_number'] = self::generateTrackingNumber($trackingCode, 10);
            $shippingDetailService->create($data);
        }

        // Keep cart intact (do not delete unselected items)
        $cart->update(['total_price' => $cart->items->sum('price')]);

        $order->load(['items', 'items.product', 'items.variation', 'items.giftCardOrder', 'items.giftCardOrder.giftCard']);
        $this->calculateOrderVat($order);

        self::orderMailer(OrderStatusEnum::Created->value, $order, $user->email, $user->first_name . ' ' . $user->last_name);

        return $order;
    });
}


    /**
     * @throws Exception
     */
    public function update(Order $order, StoreOrderRequest|UpdateOrderRequest $request, $totalDiscount = 0): Order
    {
        $cart = $request->input('cart');
        $cartService = new UserCartService();

        if ($cart) {
            $cart = $cartService->findByIdOrUuid($cart);
            if (!$cart) {
                throw new Exception('Cart not found');
            }
        }

        $cart->load(['items', 'items.product', 'items.variation', 'items.giftCardOrder']);
        $shippingOptionService = new ShippingOptionService();
        $shippingOption = $shippingOptionService->findByIdOrUuid($request->input('shipping_option'));
        if (!$shippingOption) {
            throw new Exception('Shipping Option not found');
        }

        DB::transaction(function () use ($order, $shippingOption, $cart, $request, $totalDiscount) {
            list($rate, $convertedShippingCost) = $this->getConvertedPrice($cart->currency, $shippingOption->currency, $shippingOption->price);
            $order->update([
                'init_sub_total' => $cart->total_price,
                'sub_total' => $cart->total_price - $totalDiscount,
                'discount_amount' => $totalDiscount,
                'shipping_cost' => $convertedShippingCost,
                'total_price' => ($cart->total_price - $totalDiscount) + $convertedShippingCost,
                'shipping_option_id' => $shippingOption->id,
                'status' => $request->input('status', $order->status),
                'delivery_date' => $request->input('delivery_date', $order->delivery_date),
            ]);

            OrderItem::query()->where('order_id', $order->id)->delete();
            $shippingDetailService = new ShippingDetailsService();
            $shippingDetail = $shippingDetailService->findByOrderId($order->id);
            if ($shippingDetail->isNotEmpty()) {
                $shippingDetail->delete();
            }

            $shippingAddressService = new ShippingAddressService();
            $shippingAddress = $shippingAddressService->findByIdOrUuid($order->shipping_address_id);
            if (!$shippingAddress) {
                throw new Exception('Shipping Address not found');
            }

            foreach ($cart->items as $cartItem) {
                $order_item = OrderItem::query()->create([
                    'product_id' => $cartItem->product_id,
                    'variation_id' => $cartItem->variation_id,
                    'gift_card_order_id' => $cartItem->gift_card_order_id,
                    'quantity' => $cartItem->quantity,
                    'price' => $cartItem->price,
                    'order_id' => $order->id,
                ]);
                $order_item->refresh();

                $data = $shippingAddress->toArray();
                $data['order_id'] = $order->id;
                $data['order_item_id'] = $order_item->id;
                $data['shipping_cost'] = $convertedShippingCost;
                $data['shipping_cost_currency'] = $cart->items->first()->currency;
                $data['tracking_number'] = self::generateTrackingNumber($shippingOption->code, 10);
                $shippingDetailService->create($data);
            }
        });

        $order->refresh();
        $order->load(['items', 'items.product', 'items.variation', 'items.giftCardOrder']);

        if ($request->input('status') != OrderStatusEnum::Processing->value) {
            $user = User::query()->find(request()->user['id']);
            self::orderMailer($request->input('status'), $order, $user->email, $user->first_name . ' ' . $user->last_name);
        }
        return $order;
    }

    // public function findByIdOrUuid($orderId)
    // {
    //     return Order::query()->where('id', $orderId)
    //         ->orWhere('slug', $orderId)
    //         ->where('user_id', request()->user['id'])
    //         ->with(['items', 'items.product', 'items.variation', 'items.giftCardOrder', 'items.giftCardOrder.giftCard', 'shippingDetails', 'shippingOption'])
    //         ->first();
    // }

public function findByIdOrUuid($orderId)
{
    return Order::query()
        ->where(function ($query) use ($orderId) {
            $query->where('id', $orderId)
                  ->orWhere('slug', $orderId);
        })
        ->where('user_id', request()->user['id'])
        ->with([
            'items',
            'items.product',
            'items.variation',
            'items.giftCardOrder.giftCard',
            'shippingDetails',
            'shippingOption',
            'user'
        ])
        ->first();
}

    public function delete(Order $order): void
    {
        $order->delete();
    }

public function getAll($request): object 
{
    $perPage = $request->input('per_page', 15);
    $search = $request->input('search');
    $status = $request->input('status');
    $userId = request()->user['id'];

    $query = Order::query()->where('user_id', $userId);

    // Filter by search
    if ($search) {
        $query->whereHas('items', function ($q) use ($search) {
            $q->whereHas('product', fn($q) => $q->where('name', 'like', "%$search%"))
              ->orWhereHas('giftCardOrder.giftCard', fn($q) => $q->where('name', 'like', "%$search%"));
        });
    }

    // Filter by status
    if ($status) {
        $query->where('status', $status);
    }

    // Only orders with shipping address
    $query->whereNotNull('shipping_address_id');

    $orders = $query->with([
        'items:order_id,product_id,variation_id,gift_card_order_id,quantity,price',
        'items.product:id,slug,name',
        'items.variation:id,slug,color,size,price',
        'items.giftCardOrder:id,slug,gift_card_id',
        'items.giftCardOrder.giftCard:id,name',
        'shippingAddress:id,slug,address_line1,address_line2,city,state,postal_code,country,landmark,additional_info,user_id'
    ])->paginate($perPage);

    // Get payment transactions for these orders
    $orderNumbers = $orders->pluck('order_number')->toArray();

    $payments = \App\Models\PaymentTransaction::where('user_id', $userId)
        ->where(function ($q) use ($orderNumbers) {
            foreach ($orderNumbers as $orderNumber) {
                $q->orWhere('description', 'like', "%$orderNumber%");
            }
        })
        ->get(['description', 'payment_method']);

    // Map payment methods to order numbers
    $paymentsMap = [];
    foreach ($payments as $payment) {
        // Match O-XXXX format anywhere in description
        if (preg_match('/O-[\w\d]+/i', $payment->description, $matches)) {
            $orderNum = strtoupper($matches[0]); // normalize to uppercase
            $paymentsMap[$orderNum] = $payment->payment_method;
        }
    }

    // Attach payment_option to each order
    foreach ($orders as $order) {
        $orderNum = strtoupper($order->order_number);
        $order->payment_option = $paymentsMap[$orderNum] ?? null;
    }

    return $orders;
}


    public function listByItemsDetails($request): object
    {
        $perPage = $request->input('per_page', 15);
        return $this->getOrderItemsDetail($perPage, request()->user['id']);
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
        
        $order->appendStatusLog($status->value);
        
        $order->refresh();
        $order->load(['items', 'items.product:id,name', 'items.variation:id,slug,color,size,price', 'items.giftCardOrder:id,gift_card_id', 'items.giftCardOrder.giftCard:id,name']);
        $user = User::query()->find(request()->user['id']);
        self::orderMailer(OrderStatusEnum::Cancelled->value, $order, $user->email, $user->first_name . ' ' . $user->last_name);
        return $order;
    }

    /**
     * @throws Exception
     */
    public function applyGiftCardToOrder(Order $order): array
    {
        $giftCardService = new UserGiftCardService();
        $giftCards = $giftCardService->getReceivedGiftCards();
        if (empty($giftCards)) {
            throw new Exception('No gift card found, please add a gift card first.');
        }
        $giftCardsAmount = $giftCards->sum('balance');
        if ($giftCardsAmount <= 0) {
            throw new Exception('Gift card balance is not enough');
        }
        if ($giftCardsAmount > $order->total_price) {
            $orderOffsetAmount = $order->total_price - $order->discount_amount;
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
                $total_balance = GiftCardUser::query()->where('user_id', request()->user['id'])->sum('balance');
                GiftCardActivity::query()->create([
                    'slug' => Str::uuid(),
                    'gift_card_user_id' => $giftCard->id,
                    'user_id' => request()->user['id'],
                    'description' => 'Gift Card Applied to Order',
                    'amount' => ($orderOffsetAmount - $subtractedGiftCardAmount),
                    'balance' => $total_balance,
                ]);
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
        $order->load(['items', 'items.product:id,name', 'items.variation:id,slug,color,size,price', 'items.giftCardOrder:id,gift_card_id', 'items.giftCardOrder.giftCard:id,name']);
        $user = User::query()->find(request()->user['id']);
        $name = $user->first_name . ' ' . $user->last_name;
        Notification::route('mail', [
            $user->email => $name
        ])->notify(new GiftCardAppliedToOrderNotification($order, $name));

        $this->calculateOrderVat($order);

        if (($order->total_price + $order->vat) <= 0) {
            foreach ($order->items as $orderItem) {
                $orderItem->discounted_amount = $orderItem->price;
                $orderItem->save();
            }

            $ref = Str::random();
            $order->payments()->create([
                'payable_id' => $order->id,
                'slug' => Str::uuid(),
                'transaction_ref' => $ref,
                'payment_ref' => "",
                'amount_paid' => $order->total_price,
                'date' => now(),
                'currency' => strtoupper($order->currency),
                'payment_method' => "gift_card",
                'description' => "Payment for Order #{$order->id}",
                'payment_gateway_option_id' => null,
                'order_id' => $order->id,
                'user_id' => $order->user_id
            ]);
            OrderPaid::dispatch(null, $order->id);

            return ['message' => 'Order has been fully paid', 'fully_paid' => true, 'order' => $order,];
        }  else{
            //TODO::Make this work
//        foreach ($cartItems as $cartItem) {
//                $recalculate ? $cartItem->discounted_amount = $deductedAmountFromCartItems
//                    : $cartItem->discounted_amount = $cartItem->discounted_amount + $deductedAmountFromCartItems;
//
//                $cartItem->save();
//            }
        }
        return ['message' => 'Gift Card has been applied to your order successfully', 'fully_paid' => false, 'order' => $order,];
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


    private static function saveNewOrder(
            $userId, 
            $totalPrice, 
            $shippingOptionId, 
            $shippingCost, 
            $currency,
            $slug, 
            $order_number, 
            $gift_card_id,
            $vatAmount, 
            $totalDiscount = 0, 
            $cartId = null, 
            $shippingAddressId = null
        ): Order

    {
        $order = Order::create([
            'slug' => $slug,
            'user_id' => $userId,
            'order_number' => $order_number ?? self::generateOrderNumber(),
            'init_sub_total' => $totalPrice,
            'sub_total' => $totalPrice - $totalDiscount,
            'discount_amount' => $totalDiscount,
            'shipping_cost' => $shippingCost,
            'total_price' => ($totalPrice - $totalDiscount) + $shippingCost,
            'shipping_option_id' => $shippingOptionId,
            'status' => 'processing',
            'cart_id' => $cartId,
            'currency' => $currency,
            'vat_amount' => $vatAmount,
            'shipping_address_id' => $shippingAddressId,
        ]);
        
       //   $order->appendStatusLog(OrderStatusEnum::Processing->value);
        
        return $order->refresh();
    }
    
    //     private static function saveNewOrder(
    //     $userId,
    //     $totalPrice,
    //     $shippingOptionId,
    //     $shippingCost,
    //     $currency,
    //     $slug,
    //     $order_number,
    //     $gift_card_id,
    //     $totalDiscount = 0,
    //     $cartId = null,
    //     $shippingAddressId = null,
    //     array $items = [] 
    // ): Order {
    //     $order = Order::create([
    //         'slug' => $slug,
    //         'user_id' => $userId,
    //         'order_number' => $order_number ?? self::generateOrderNumber(),
    //         'init_sub_total' => $totalPrice,
    //         'sub_total' => $totalPrice - $totalDiscount,
    //         'discount_amount' => $totalDiscount,
    //         'shipping_cost' => $shippingCost,
    //         'total_price' => ($totalPrice - $totalDiscount) + $shippingCost,
    //         'shipping_option_id' => $shippingOptionId,
    //         'status' => 'processing',
    //         'cart_id' => $cartId,
    //         'currency' => $currency,
    //         'shipping_address_id' => $shippingAddressId,
    //         'items' => json_encode($items), 
    //     ]);
    
    //     $order->appendStatusLog(OrderStatusEnum::Processing->value);
    
    //     return $order->refresh();
    // }


    // private function orderMailer($status, $order, $email, $name): void
    // {
    //     if ($status == OrderStatusEnum::Processing->value) {
    //         Notification::route('mail', [
    //             $email => $name,
    //         ])->notify(new OrderProcessedNotification($order, $name));
    //     } elseif ($status == OrderStatusEnum::Completed->value) {
    //         Notification::route('mail', [
    //             $email => $name,
    //         ])->notify(new OrderDeliveredNotification($order, $name));
    //     } elseif ($status == OrderStatusEnum::Shipped->value) {
    //         Notification::route('mail', [
    //             $email => $name,
    //         ])->notify(new OrderShippedNotification($order, $name));
    //     } elseif ($status == OrderStatusEnum::Cancelled->value) {
    //         Notification::route('mail', [
    //             $email => $name,
    //         ])->notify(new OrderCancelledNotification($order, $name));
    //     }
    // }
    
        private function orderMailer($status, $order, $email, $name): void
    {
        // Log the status change
        $order->appendStatusLog($status);
    
        if ($status == OrderStatusEnum::Processing->value) {
            Notification::route('mail', [$email => $name])
                ->notify(new OrderProcessedNotification($order, $name));
        } elseif ($status == OrderStatusEnum::Completed->value) {
            Notification::route('mail', [$email => $name])
                ->notify(new OrderDeliveredNotification($order, $name));
        } elseif ($status == OrderStatusEnum::Shipped->value) {
            Notification::route('mail', [$email => $name])
                ->notify(new OrderShippedNotification($order, $name));
        } elseif ($status == OrderStatusEnum::Cancelled->value) {
            Notification::route('mail', [$email => $name])
                ->notify(new OrderCancelledNotification($order, $name));
        }
    }

}
