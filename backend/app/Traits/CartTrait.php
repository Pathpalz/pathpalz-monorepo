<?php

namespace App\Traits;

use App\Http\Requests\AddItemsToCartRequest;
use App\Models\CartItem;
use App\Models\DiscountCode;
use App\Models\Product;
use App\Services\Admin\AdminVatService;
use Exception;
use Illuminate\Database\Eloquent\ModelNotFoundException;
use InvalidArgumentException;

trait CartTrait
{
    use CurrencyTrait;

    public function firstValidationForAddToCart($request): array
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

        // Get User Currency
        $targetCurrency = $this->getUserTargetCurrency();

        return [$products, $targetCurrency];
    }

    /**
     * @throws Exception
     */
    public function processItemsToCart($products, $cart, $targetCurrency): void
    {
        // Process each product in the request
        foreach ($products as $item) {
            $productId = $item['product'];
            $quantity = $item['quantity'];
            $variation = $item['variation'] ?? null;
            $variationData = null;
            $variationId = null;

            // Find the product
            $product = Product::query()
                ->where('status', '=','active')
                ->with(['variations'])
                ->where('slug', '=', $productId)
                ->first();
            if (!$product) {
                throw new ModelNotFoundException("Product with ID {$productId} not found.");
            }

            if (!empty($variation)) {
                $variationData = $product->variations->where('slug', $variation)?->first();
                if (!$variationData) {
                    throw new ModelNotFoundException("Variation with slug {$variation} not found for product {$product->name}.");
                }
                $variationId = $variationData->id;

                if ($variationData->qty == 0) {
                    throw new Exception("Variation of Product {$product->name} is out of stock.");
                }

                if ($variationData->qty < $quantity) {
                    throw new Exception("The Variation of Product {$product->name} you chose is has a quantity lower than the requested quantity.");
                }
            } else {
                if ($product->qty == 0) {
                    throw new Exception("Product {$product->name} with slug {$productId} is out of stock. Available quantity is {$product->qty}.");
                }

                if ($quantity > $product->qty) {
                    throw new Exception("Quantity is greater than available stock for product {$product->name} with slug {$productId}. Reduce quantity below {$product->qty}.");
                }
            }

            // Handle cart items
            $cartItem = CartItem::query()->where('product_id', $product->id)
                ->where('cart_id', $cart->id)
                ->where('variation_id', $variationId)
                ->first();

            $newQuantity = $cartItem ? $cartItem->quantity + $quantity : $quantity;

            if (!empty($variation) && $variationData) {
                $rate = $variationData->price;
                $itemPrice = $variationData->price * $newQuantity;
            } else {
                $rate = $product->price;
                $itemPrice = $product->price * $newQuantity;
            }

            list($currencyConversionRate,$convertedItemPrice) = $this->getConvertedPrice($targetCurrency, $product->currency, $itemPrice);

            if ($cartItem) {
                $cartItem->update([
                    'quantity' => $newQuantity,
                    'price' => $convertedItemPrice,
                    'rate' => $rate * $currencyConversionRate,
                ]);
            } else {
                $cartItemData = [
                    'product_id' => $product->id,
                    'quantity' => $quantity,
                    'cart_id' => $cart->id,
                    'rate' => $rate * $currencyConversionRate,
                ];
                if (!empty($variation) && $variationData) {
                    $cartItemData['variation_id'] = $variationData->id;
                }
                if ($convertedItemPrice !== $itemPrice) {
                    $cartItemData['price'] = $convertedItemPrice;
                    $cartItemData['currency'] = $targetCurrency;
                } else {
                    $cartItemData['price'] = $itemPrice;
                    $cartItemData['currency'] = $product->currency;
                }
                CartItem::query()->create($cartItemData);
            }
        }

        // Update total price of the cart
        $cart->refresh();
        $subPrice = $cart->items->sum('price');
        $totalDiscount = $cart->items->sum('discounted_amount');
        $totalPrice = $subPrice - $totalDiscount;
        $cart->update(['total_price' => $totalPrice]);

        $this->calculateVat($cart);
    }

    public function getInStockStatus($cart): void
    {
        //get in-stock status
        $cart->items->each(function ($item) {
            if (!is_null($item->product_id)) {
                if ($item->product->qty > $item->quantity) {
                    $item->in_stock = true;
                } else {
                    $item->in_stock = false;
                }
            }
        });
    }

    // public function calculateVat($cart): void
    // {
    //     //calculate vat
    //     $vatService = new AdminVatService();
    //     list($totalOrderVat, $totalLocalEstimatedTime, $totalForeignEstimatedTime) = $vatService->calculateItemVat($cart->items);
    //     $cart->vat = $totalOrderVat;
    //     $cart->total_local_estimated_deliverry_time = $totalLocalEstimatedTime;
    //     $cart->total_foreign_estimated_deliverry_time = $totalForeignEstimatedTime;
    //     $cart->total_estimated_deliverry_time = $totalLocalEstimatedTime + $totalForeignEstimatedTime;
    // }

    public function calculateVat($cart): void
{
    $vatService = new AdminVatService();
    list($totalOrderVat, $totalLocalEstimatedTime, $totalForeignEstimatedTime) = $vatService->calculateItemVat($cart->items);

    $cart->vat = $totalOrderVat;
    $cart->total_local_estimated_delivery_time = $totalLocalEstimatedTime;
    $cart->total_foreign_estimated_delivery_time = $totalForeignEstimatedTime;
    $cart->total_estimated_delivery_time = $totalLocalEstimatedTime + $totalForeignEstimatedTime;

    // Persist to database
    $cart->save();
}

    /**
     * @throws Exception
     */
    public function applyDiscountToCart($code, $cart, bool $recalculate = false): void
    {
        if (!$cart) {
            throw new Exception('Shopping Cart is empty add products to cart.');
        }

        if (!is_null($cart->discount_code)) {
            throw new Exception('Discount code already applied to this cart.');
        }

        $discount = DiscountCode::query()->where('code', $code)
            ->where('expires_at', '>', now())
            ->first();

        if (!$discount) {
            throw new Exception('Invalid or expired discount code.');
        }

        $cartItems = $cart->items;
        if (!is_null($discount->amount) && is_null($discount->percentage)) {
            if ($discount->amount <= 0) {
                throw new Exception('Discount amount must be greater than zero.');
            }

            $deductedAmountFromCartItems = round($discount->amount / count($cartItems), 2);
            foreach ($cartItems as $cartItem) {
                $recalculate ? $cartItem->discounted_amount = $deductedAmountFromCartItems
                    : $cartItem->discounted_amount = $cartItem->discounted_amount + $deductedAmountFromCartItems;

                $cartItem->save();
            }
        }

        elseif (!is_null($discount->percentage) && is_null($discount->amount)) {
            if ($discount->percentage <= 0 || $discount->percentage > 100) {
                throw new Exception('Discount percentage must be between 1 and 100.');
            }

            foreach ($cartItems as $cartItem) {
                $deductedAmountFromCartItems = round($cartItem->price * ($discount->percentage / 100), 2);
                $recalculate ? $cartItem->discounted_amount = $deductedAmountFromCartItems
                    : $cartItem->discounted_amount = $cartItem->discounted_amount + $deductedAmountFromCartItems;

                $cartItem->save();
            }
        }

        $total = $cart->items->sum('price');
        $cart->update(['discount_code_id' => $discount->id, 'total_price' => $total]);
    }
}
