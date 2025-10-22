<?php

namespace App\Services;

use App\Http\Requests\AddItemsToCartRequest;
use App\Http\Requests\ApplyDiscountCodeToCartRequest;
use App\Models\GiftCardOrder;
use Illuminate\Database\Eloquent\ModelNotFoundException;
use App\Models\Cart;
use App\Models\CartItem;
use App\Models\DiscountCode;
use App\Models\Product;
use App\Traits\GetAuthUserProfileTrait;
use App\Traits\OrderTrait;
use Exception;
use Illuminate\Database\Eloquent\Model;
use Illuminate\Http\Request;
use Illuminate\Support\Str;
use InvalidArgumentException;

class UserCartService
{
    use GetAuthUserProfileTrait;
    use OrderTrait;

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

    public function addToCart($request): array
    {
        // Ensure products are always an array
        if (is_array($request)) {
            $products = $request['products'] ?? [$request];
        } elseif ($request instanceof AddItemsToCartRequest) {
            $products = $request->has('products') ? $request->input('products') : [$request->all()];
        } else {
            throw new InvalidArgumentException('Invalid request type.');
        }

        // Validate products array
        foreach ($products as $item) {
            if (empty($item['product']) || $item['quantity'] <= 0) {
                throw new InvalidArgumentException('Invalid product ID or quantity.');
            }
        }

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

        // Process each product in the request
        foreach ($products as $item) {
            $productId = $item['product'];
            $quantity = $item['quantity'];

            // Find the product
            $product = Product::query()
                ->where('status', '=','active')
                ->find($productId);
            if (!$product) {
                throw new ModelNotFoundException("Product with ID {$productId} not found.");
            }

            if ($product->qty == 0) {
                throw new Exception("Product {$product->name} with slug {$productId} is out of stock. Available quantity is {$product->qty}.");
            }

            if ($quantity > $product->qty) {
                throw new Exception("Quantity is greater than available stock for product {$product->name} with slug {$productId}. Reduce quantity below {$product->qty}.");
            }

            // Handle cart items
            $cartItem = CartItem::query()->where('product_id', $product->id)->where('cart_id', $cart->id)->first();
            $itemPrice = $product->price * $quantity;

            if ($cartItem) {
                $cartItem->update([
                    'quantity' => $cartItem->quantity + $quantity,
                    'price' => $cartItem->price + $itemPrice,
                ]);
            } else {
                CartItem::query()->create([
                    'product_id' => $product->id,
                    'quantity' => $quantity,
                    'price' => $itemPrice,
                    'cart_id' => $cart->id,
                ]);
            }
        }

        // Update total price of the cart
        $totalPrice = $cart->items->sum('price');
        $cart->update(['total_price' => $totalPrice]);

        return $cart->load(['items', 'items.product']);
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
            'price' => $$giftOrder->total_price,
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
            $product = Product::query()
                ->where('status', '=','active')
                ->find($item['product']);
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

            return $this->removeCartItemAndReprocessOrder($cartItem, $quantity, null, $cart, $gift_card_order);
        }

        if (!is_null($productId)) {
            $product = Product::query()->find($productId);
            if (!$product) {
                throw new Exception('Product not found.');
            }

            $cartItem = $cart->items()->where('product_id', $product->id)->first();
            if (!$cartItem) {
                throw new Exception('Product not found in the cart.');
            }

            return $this->removeCartItemAndReprocessOrder($cartItem, $quantity, $product, $cart);
        }
        return ["You must specify a product or gift card order to remove from the cart.", $cart];
    }


    /**
     * @throws Exception
     */
    public function getActiveCart(): ?Model
    {
        // Query the active cart for the user
        return Cart::query()
            ->with(['items', 'items.product', 'items.giftCardOrder'])
            ->where('user_id', request()->user['id'])
            ->where('status', '=', 1)
            ->first();
    }


    /**
     * @throws Exception
     */
    public function applyDiscount(ApplyDiscountCodeToCartRequest $request): void
    {
        $code = $request->input('code');
        $cart = $this->getActiveCart();
        if (!$cart) {
            throw new Exception('Shopping Cart is empty add products to cart.');
        }

        $discount = DiscountCode::query()->where('code', $code)
            ->where('expires_at', '>', now())
            ->first();

        if (!$discount) {
            throw new Exception('Invalid or expired discount code.');
        }

        $subtotal = $cart->items->sum(fn($item) => $item->quantity * $item->price);
        $total = $subtotal - ($discount->amount ?? $subtotal * ($discount->percentage / 100));
        $cart->update(['discount_code_id' => $discount->id, 'total_price' => $total]);
    }

    public function findByIdOrUuid($cartId)
    {
        return Cart::where('slug', $cartId)
            ->where('user_id', request()->user['id'])
            ->first();
    }
}
