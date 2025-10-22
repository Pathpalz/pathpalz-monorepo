<?php

namespace App\Services;

use App\Http\Requests\ApplyDiscountCodeToCartRequest;
use App\Models\Cart;
use App\Models\CartItem;
use App\Models\Product;
use App\Models\ProductVariation;
use App\Traits\CartTrait;
use App\Traits\OrderTrait;
use Exception;
use Illuminate\Database\Eloquent\Model;
use Illuminate\Http\Request;
use Illuminate\Support\Str;

class CartService
{
    use OrderTrait;
    use CartTrait;

    /**
     * @throws Exception
     */
//    public function addToCart($request): array
//    {
//        $sessionId = $request->input('session_id');
//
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
//        if ($sessionId) {
//            $cart = Cart::query()->where('session_id', $sessionId)
//                ->where('status', '=', 1)
//                ->first();
//
//            if (!$cart) {
//                $sessionId = session()->getId();
//                $cart = Cart::query()->create([
//                    'slug' => Str::uuid(),
//                    'session_id' => $sessionId,
//                    'status' => 1,
//                ]);
//            }
//        }
//        else {
//            $sessionId = session()->getId();
//            $cart = Cart::query()->create([
//                'slug' => Str::uuid(),
//                'session_id' => $sessionId,
//                'status' => 1,
//            ]);
//        }
//
//        // Handle cart items
//        $cart->refresh();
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
//        return [$cart->load(['items', 'items.product']), $sessionId];
//    }


    public function addToCart($request): array
    {
        $sessionId = $request->input('session_id');

        list($products, $targetCurrency) = $this->firstValidationForAddToCart($request);

        // Find or create the cart
        $cart = Cart::query()->where('session_id', $sessionId)
            ->where('status', '=', 1)
            ->first();

        // if (!$cart) {
        //     $sessionId = session()->getId();
        //     $cart = Cart::query()->create([
        //         'slug' => Str::uuid(),
        //         'session_id' => $sessionId,
        //         'status' => 1,
        //     ]);
        //     $cart->refresh();
        // }
        if (!$cart) {
            $cart = Cart::query()->create([
                'slug' => Str::uuid(),
                'session_id' => $sessionId, 
                'status' => 1,
            ]);
            $cart->refresh();
        }

        $this->processItemsToCart($products, $cart, $targetCurrency);
        return [$cart->load(['items', 'items.product', 'items.variation']), $sessionId];
    }

    public function addManyToCart(array $request, $session_id = null): Cart
    {
        $cart = Cart::query()
            ->where('session_id', $session_id ?? session()->getId())
            ->where('status', '=', 1)
            ->first();

        if (!$cart) {
            $cart = Cart::query()->create([
                'slug' => Str::uuid(),
                'session_id' => session()->getId(),
                'status' => 1
            ]);
        }
        $cartItemsArray = [];
        $totalPrice = 0;
        foreach ($request as $item) {
            $product = Product::query()->where('status','=',  'active')->find($item['product']);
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

        return $cart;
    }

    /**
     * @throws Exception
     */
    public function removeFromCart(Request $request): array
    {
        $productId = $request->input('product');
        $variationId = $request->input('variation');
        $quantity = $request->input('quantity', 1);

        $product = Product::query()->find($productId);
        if (!$product) {
            throw new Exception('Product not found.');
        }

        $cart = $this->getActiveCart($request);
        if (!$cart) {
            throw new Exception('Shopping Cart is empty. Add products to the cart.');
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
    
    public function clearCart($request): ?Model
    {
            $cart = $this->getActiveCart($request);
        
            if (!$cart) {
                throw new Exception('Shopping Cart is empty or does not exist.');
            }
            // Delete all items
            $cart->items()->delete();
            return $cart->fresh(['items']);
    }


    /**
     * @throws Exception
     */
    public function getActiveCart($request): ?Model
    {
        $sessionId = $request->query('session_id');
        $cart = null;
        
        // Query the active cart for the user
        if ($sessionId) {
            $cart = Cart::query()
                ->with(['items', 'items.product', 'items.variation'])
                ->where('session_id', $sessionId)
                ->where('status', '=', 1)
                ->first();
        }
        return $cart;
    }



    /**
     * @throws Exception
     */
    public function applyDiscount(ApplyDiscountCodeToCartRequest $request): void
    {
        $code = $request->input('code');
        $cart = $this->getActiveCart($request);
        $this->applyDiscountToCart($code, $cart);
    }

    public function findByIdOrUuid($cartId, $sessionId = null)
    {
        return Cart::where('slug', $cartId)
            ->where('session_id', $sessionId ?? session()->getId())
            ->first();
    }
}
