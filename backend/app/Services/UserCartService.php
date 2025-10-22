<?php

namespace App\Services;

use App\Models\DiscountCode;
use App\Models\GiftCardOrder;
use App\Models\ProductVariation;
use App\Services\Admin\AdminVatService;
use App\Services\Admin\ProductTagActionService;
use App\Traits\CartTrait;
use App\Traits\CurrencyTrait;
use App\Models\Cart;
use App\Models\CartItem;
use App\Models\Product;
use App\Traits\GetAuthUserProfileTrait;
use App\Traits\OrderTrait;
use Exception;
use Illuminate\Database\Eloquent\Model;
use Illuminate\Http\Request;
use Illuminate\Support\Carbon;
use Illuminate\Support\Str;

class UserCartService
{
    use GetAuthUserProfileTrait;
    use OrderTrait;
    use CurrencyTrait;
    use CartTrait;

    /**
     * @throws Exception
     */
//    public function addToCart($request): Cart
//    {
//        $productId = $request->input('product');
//        $quantity = $request->input('quantity', 1);
//
//        // Find the product
//        $product = Product::query()->where('slug', $productId)->first();
//        if (!$product) {
//            throw new ModelNotFoundException('Product not found.');
//        }
//        if ($product->qty == 0) {
//            throw new Exception('Product is out of stock.');
//        }
//        if ($quantity > $product->qty) {
//            throw new Exception('Requested quantity is more than available stock.');
//        }
//
//        // Find or create the cart
//        $cart = Cart::query()
//            ->where('status', '=', 1)
//            ->where('user_id', request()->user['id'])
//            ->first();
//
//        if (!$cart) {
//            $cart = Cart::query()->create([
//                'slug' => Str::uuid(),
//                'user_id' => request()->user['id'],
//                'status' => 1,
//            ]);
//            $cart->refresh();
//        }
//
//        // Handle cart items
//        $cartItem = CartItem::query()->where('product_id', $product->id)->where('cart_id', $cart->id)->first();
//        $itemPrice = $product->price * $quantity;
//
//        if ($cartItem) {
//            $cartItem->update([
//                'quantity' => $quantity,
//                'price' => $itemPrice,
//            ]);
//        } else {
//            CartItem::query()->create([
//                'product_id' => $product->id,
//                'quantity' => $quantity,
//                'price' => $itemPrice,
//                'cart_id' => $cart->id,
//            ]);
//        }
//
//        // Update total price of the cart
//        $totalPrice = $cart->items->sum('price');
//        $cart->update(['total_price' => $totalPrice]);
//
//        return $cart->load(['items', 'items.product']);
//    }

    public function addToCart($request): Cart
    {
        list($products, $targetCurrency) = $this->firstValidationForAddToCart($request);

        // Find or create the cart
        $cart = Cart::query()->where('user_id', $request->user['id'])
            ->where('status', '=', 1)
            ->first();

        if (!$cart) {
            $cart = Cart::query()->create([
                'slug' => Str::uuid(),
                'user_id' => $request->user['id'],
                'status' => 1,
            ]);
            $cart->refresh();
        }

        $this->processItemsToCart($products, $cart, $targetCurrency);
        return $cart;
    }

    /**
     * @throws Exception
     */
    public function recalculateDiscount($cart, $request): object
    {
        if (!is_null($cart->discount_code_id)) {
            $code = DiscountCode::query()->where('id', $cart->discount_code_id)->first();
            if ($code && Carbon::parse($code->expires_at)->lessThan(now())) {
                $this->applyDiscountToCart($code, $cart, true);
            }
        }
        $productTagActionService = new ProductTagActionService();
        return $productTagActionService->applyTagActionsToOrder($cart);
    }

    public function addGiftCardOrderToCart($giftOrder, $user): void
    {
        // Find or create the cart
        $cart = Cart::query()->where('user_id', $user['id'])
            ->where('status', '=', 1)
            ->first();

        if (!$cart) {
            $cart = Cart::query()->create([
                'slug' => Str::uuid(),
                'user_id' => $user['id'],
                'status' => 1,
            ]);
            $cart->refresh();
        }

        CartItem::query()->create([
            'gift_card_order_id' => $giftOrder->id,
            'quantity' => $giftOrder->quantity,
            'price' => $giftOrder->total_price,
            'cart_id' => $cart->id,
        ]);

        // Update total price of the cart
        $totalPrice = $cart->items->sum('price');
        $cart->update(['total_price' => $totalPrice]);
    }

    public function addManyToCart(array $request): Cart
    {
        $cart = Cart::query()
            ->where('status', '=', 1)
            ->where('user_id', request()->user['id'])
            ->first();

        if (!$cart) {
            $cart = Cart::query()->create([
                'slug' => Str::uuid(),
                'user_id' => request()->user['id'],
                'session_id' => session()->getId(),
                'status' => 1
            ]);
        }
        $cartItemsArray = [];
        $totalPrice = 0;
        foreach ($request as $item) {
            $product = Product::query()->where('status', '=','active')->find($item['product']);
            $quantity = $item['quantity'];
            $itemPrice = $product->price * $quantity;
            $totalPrice += $itemPrice;
            $cartItemsArray[] = [
                'product_id' => $product->id,
                'quantity' => $quantity,
                'price' => $itemPrice,
                'cart_id' => $cart->id,
                'created_at' => now(),
                'updated_at' => now(),
            ];
        }
        $cart->update(['total_price' => $totalPrice]);
        CartItem::query()->insert($cartItemsArray);
        $cart->refresh();
        return $cart->load(['items', 'items.product', 'items.variation', 'items.giftCardOrder']);
    }

    /**
     * @throws Exception
     */
    public function removeFromCart(Request $request): array
    {
        $productId = $request->input('product');
        $variationId = $request->input('variation');
        $gift_card_order = $request->input('gift_card');
        $quantity = $request->input('quantity', 1);

        $cart = $this->getActiveCart();
        if (!$cart) {
            throw new Exception('Shopping Cart is empty. Add products to the cart.');
        }

        if (!is_null($gift_card_order)) {
            $gift_card_order = GiftCardOrder::query()->where('slug', $gift_card_order)->first();
            if (!$gift_card_order) {
                throw new Exception('Product not found.');
            }

            $cartItem = $cart->items()->where('gift_card_order_id', $gift_card_order->id)->first();
            if (!$cartItem) {
                throw new Exception('Product not found in the cart.');
            }

            return $this->removeCartItemAndReprocessOrder($cartItem, $quantity, null, $cart, null, $gift_card_order);
        }

        if (!is_null($productId)) {
            $product = Product::query()->find($productId);
            if (!$product) {
                throw new Exception('Product not found.');
            }

            $variation = null;
            if (isset($variationId)) {
                $variation = ProductVariation::query()->where('slug', $variationId)->first();
                if (!$variation) {
                    throw new Exception('Product Variation not found.');
                }
                $cartItem = $cart->items()->where('product_id', $product->id)
                    ->where('variation_id', $variation->id)
                    ->first();
            } else {
                $cartItem = $cart->items()->where('product_id', $product->id)->first();
            }

            if (!$cartItem) {
                throw new Exception('Product not found in the cart.');
            }

            return $this->removeCartItemAndReprocessOrder($cartItem, $quantity, $product, $cart, $variation);
        }
        return ["You must specify a product or gift card order to remove from the cart.", $cart];
    }


    public function clearCart(Request $request): ?Model
        {
            // Get the active cart for the logged-in user
            $cart = $this->getActiveCart();
        
            if (!$cart) {
                throw new Exception('Shopping cart is empty.');
            }
        
            // Delete all items (products, variations, gift cards)
            $cart->items()->delete();
        
            return $cart->fresh(['items']);
        }

    /**
     * @throws Exception
     */
    public function getActiveCart(): ?Model
    {
        // Query the active cart for the user
        return Cart::query()
            ->with(['items', 'items.product', 'items.variation', 'items.giftCardOrder'])
            ->where('user_id', request()->user['id'])
            ->where('status', '=', 1)
            ->first();
    }


    /**
     * @throws Exception
     */
    public function applyDiscount($request, bool $recalculate = false): void
    {
        $code = $request->input('code');
        $cart = $this->getActiveCart($request);
        $this->applyDiscountToCart($code, $cart, $recalculate);
    }

    // public function findByIdOrUuid($cartId)
    // {
    //     return Cart::where('slug', $cartId)
    //         ->where('user_id', request()->user['id'])
    //         ->first();
    // }
           public function findByIdOrUuid($cartId)
    {
        return Cart::where(function ($q) use ($cartId) {
                $q->where('slug', $cartId)
                  ->orWhere('id', $cartId);
            })
            ->where('user_id', request()->user['id'])
            ->first();
    }


}
