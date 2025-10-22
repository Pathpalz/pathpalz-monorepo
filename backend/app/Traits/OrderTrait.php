<?php

namespace App\Traits;

use App\Models\CartItem;
use App\Models\Order;
use App\Models\OrderItem;
use App\Models\Product;
use App\Services\Admin\AdminVatService;
use App\Services\ShippingOptionService;
use Illuminate\Contracts\Pagination\LengthAwarePaginator;
use Illuminate\Database\Eloquent\Builder;
use Illuminate\Database\Eloquent\Collection;
use Illuminate\Database\Eloquent\Model;
use Log;


trait OrderTrait
{
    // public function removeCartItemAndReprocessOrder(
    //     $cartItem, mixed $quantity, Model|Collection|Builder|array|null $product, Model $cart, Model $variation = null,
    //     Model|Collection|Builder|array|null $gift_card_order = null): array
    // {
    //     $message = "No product quantity to remove from cart";
    //     $currency = $cartItem->currency;

    //     if (!is_null($gift_card_order)) {
    //         $cartItem->delete();
    //         $message = "Gift Card has been removed from the cart.";
    //     }

    //     if (!is_null($product)) {
    //         $newQuantity = $cartItem->quantity - $quantity;

    //         if ($newQuantity <= 0) {
    //             $cartItem->delete();
    //             $message = "Product has been removed from the cart.";
    //         } else {
    //             if (isset($variation)) {
    //                 $price = $variation->price * $newQuantity;
    //             } else {
    //                 $price = $product->price * $newQuantity;
    //             }
    //             $convertedItemPrice = $this->getConvertedPrice($currency, $product->currency, $price);
    //             $cartItem->update(['quantity' => $newQuantity, 'price' => $convertedItemPrice]);
    //             $message = "You successfully reduced the quantity by $quantity.";
    //         }
    //     }

    //     if (CartItem::query()->where('cart_id', $cart->id)->doesntExist()) {
    //         $cart->delete();
    //         $cart = [];
    //     } else {
    //         // Reload the cart after updating
    //         $cart->refresh()->load(['items', 'items.product', 'items.variation', 'items.giftCardOrder']);
    //         $totalPrice = $cart->items->sum('price');
    //         $cart->update(['total_price' => $totalPrice]);

    //         if (Order::query()->where('cart_id', $cart->id)->exists()) {
    //             $order = Order::query()->select('id')->where('cart_id', $cart->id)->first();
    //             $shippingOptionService = new ShippingOptionService();
    //             $shippingOption = $shippingOptionService->findByIdOrUuid($order->shipping_option_id);
    //             $convertedShippingPrice = $this->getConvertedPrice($currency, $shippingOption->currency, $shippingOption->price);
    //             $order->update([
    //                 'sub_total' => $cart->total_price,
    //                 'total_price' => $cart->total_price + $convertedShippingPrice,
    //             ]);

    //             if (!is_null($gift_card_order)) {
    //                 $orderItem = OrderItem::query()->where('order_id', $order->id)->where('gift_card_order_id', $gift_card_order->id)->first();
    //                 if ($orderItem) {
    //                     $orderItem->delete();
    //                     $message .= " Gift Card has been removed from the order.";
    //                 }
    //                 $gift_card_order->delete();
    //             }

    //             if (!is_null($product)) {
    //                 if (isset($variation)) {
    //                     $orderItem = OrderItem::query()->where('order_id', $order->id)
    //                         ->where('product_id', $product->id)
    //                         ->where('variation_id', $variation->id)
    //                         ->first();
    //                 } else {
    //                     $orderItem = OrderItem::query()->where('order_id', $order->id)->where('product_id', $product->id)->first();
    //                 }

    //                 if ($orderItem) {
    //                     if ($orderItem->quantity - $quantity <= 0) {
    //                         $orderItem->delete();
    //                         $message .= " Product has been removed from the order.";
    //                     } else {
    //                         $orderItem->update(['quantity' => $orderItem->quantity - $quantity]);
    //                         Product::query()->where('id', $product->id)->increment('quantity', $quantity);
    //                     }
    //                 }
    //             }
    //         }
    //     }
    //     if (empty($cart)) {
    //         return array($message, $cart);
    //     } else{
    //         $this->calculateVat($cart);
    //         return array($message, $cart->load(['items', 'items.product', 'items.variation', 'items.giftCardOrder']));
    //     }
    // }
    
    
    public function removeCartItemAndReprocessOrder(
    $cartItem,
    mixed $quantity,
    Model|Collection|Builder|array|null $product,
    Model $cart,
    Model $variation = null,
    Model|Collection|Builder|array|null $gift_card_order = null
): array {
    $message = "No product quantity to remove from cart";
    $currency = $cartItem->currency;

    if (!is_null($gift_card_order)) {
        $cartItem->delete();
        $message = "Gift Card has been removed from the cart.";
    }

    if (!is_null($product)) {
        $newQuantity = $cartItem->quantity - $quantity;

        if ($newQuantity <= 0) {
            $cartItem->delete();
            $message = "Product has been removed from the cart.";
        } else {
            $price = isset($variation)
                ? $variation->price * $newQuantity
                : $product->price * $newQuantity;

            list(, $convertedItemPrice) = $this->getConvertedPrice($currency, $product->currency, $price);

            $cartItem->update([
                'quantity' => $newQuantity,
                'price'    => floatval(str_replace(',', '', $convertedItemPrice))
            ]);

            $message = "You successfully reduced the quantity by $quantity.";
        }
    }

    if (CartItem::query()->where('cart_id', $cart->id)->doesntExist()) {
        $cart->delete();
        $cart = [];
    } else {
        $cart->refresh()->load(['items', 'items.product', 'items.variation', 'items.giftCardOrder']);
        $totalPrice = $cart->items->sum('price');
        $cart->update(['total_price' => $totalPrice]);

        if (Order::query()->where('cart_id', $cart->id)->exists()) {
            $order = Order::query()->select('id')->where('cart_id', $cart->id)->first();
            $shippingOptionService = new ShippingOptionService();
            $shippingOption = $shippingOptionService->findByIdOrUuid($order->shipping_option_id);

            list(, $convertedShippingPrice) = $this->getConvertedPrice(
                $currency,
                $shippingOption->currency,
                str_replace(',', '', $shippingOption->price)
            );

            $order->update([
                'sub_total'   => $cart->total_price,
                'total_price' => floatval($cart->total_price + $convertedShippingPrice),
            ]);

            if (!is_null($gift_card_order)) {
                $orderItem = OrderItem::query()
                    ->where('order_id', $order->id)
                    ->where('gift_card_order_id', $gift_card_order->id)
                    ->first();

                if ($orderItem) {
                    $orderItem->delete();
                    $message .= " Gift Card has been removed from the order.";
                }

                $gift_card_order->delete();
            }

            if (!is_null($product)) {
                $orderItemQuery = OrderItem::query()
                    ->where('order_id', $order->id)
                    ->where('product_id', $product->id);

                if (isset($variation)) {
                    $orderItemQuery->where('variation_id', $variation->id);
                }

                $orderItem = $orderItemQuery->first();

                if ($orderItem) {
                    if ($orderItem->quantity - $quantity <= 0) {
                        $orderItem->delete();
                        $message .= " Product has been removed from the order.";
                    } else {
                        $orderItem->update([
                            'quantity' => $orderItem->quantity - $quantity
                        ]);

                        Product::query()->where('id', $product->id)->increment('quantity', $quantity);
                    }
                }
            }
        }
    }

    if (empty($cart)) {
        return [$message, $cart];
    } else {
        $this->calculateVat($cart);
        return [$message, $cart->load(['items', 'items.product', 'items.variation', 'items.giftCardOrder'])];
    }
}



    public function getOrderItemsDetail($perPage, $userId): LengthAwarePaginator
    {
        return OrderItem::query()
            ->leftJoin('products', 'products.id', '=', 'order_items.product_id')
            ->with([
                'order',
                'product:id,slug,name,price',
                'variation',
                'giftCardOrder',
                'shippingDetail:id,order_item_id,address_line1,address_line2,city,state,postal_code,country,delivery_date',
                'order.payments:id,payable_id,payable_type,payment_gateway_option_id',
                'order.payments.paymentGatewayOption:id,name'
            ])
            ->whereHas('order', function ($q) use($userId) {
                $q->where('user_id', '=', $userId);
            })
            ->select('order_items.*', 'products.qty AS qty')
            ->selectRaw('CASE WHEN qty > 0 THEN TRUE ELSE FALSE END AS buy_again')
            ->paginate($perPage);
    }

    // public function calculateOrderVat($order): void
    // {
    //     //calculate vat
    //     $vatService = new AdminVatService();
    //     list($totalOrderVat, $totalLocalEstimatedTime, $totalForeignEstimatedTime) = $vatService->calculateItemVat($order->items);
    //     $order->vat_amount = $totalOrderVat;
    //     $order->save();
    //     $order->total_local_estimated_delivery_time = $totalLocalEstimatedTime;
    //     $order->total_foreign_estimated_delivery_time = $totalForeignEstimatedTime;
    //     $order->total_estimated_delivery_time = $totalLocalEstimatedTime + $totalForeignEstimatedTime;
    // }
    
    
public function calculateOrderVat($order): void
{
    // Force-load items to get the newly created order items
    $items = $order->items()->get();  

    Log::info('Calculating VAT for order items', [
        'order_id' => $order->id,
        'items_count' => $items->count(),
        'items' => $items->toArray()
    ]);

    $vatService = new AdminVatService();
    list($totalOrderVat, $totalLocalEstimatedTime, $totalForeignEstimatedTime) = $vatService->calculateItemVat($items);

    $order->vat_amount = $totalOrderVat;
    $order->total_local_estimated_delivery_time = $totalLocalEstimatedTime;
    $order->total_foreign_estimated_delivery_time = $totalForeignEstimatedTime;
    $order->total_estimated_delivery_time = $totalLocalEstimatedTime + $totalForeignEstimatedTime;

    $order->save();
}





}
