<?php

namespace App\Http\Controllers\API\User;

use App\Http\Controllers\Controller;
use App\Http\Requests\AddItemsToCartRequest;
use App\Http\Requests\ApplyDiscountCodeToCartRequest;
use App\Services\UserCartService;
use Exception;
use Illuminate\Http\JsonResponse;
use Illuminate\Http\Request;
use Illuminate\Validation\Rule;
use Log;

class UserCartController extends Controller
{
    public function __construct(protected UserCartService $cartService)
    {}

    /**
     * @throws Exception
     */
    // public function index(Request $request): JsonResponse
    // {
    //     $cart = $this->cartService->getActiveCart();
    //     if (!$cart) {
    //         return response()->json(['cart' => []], 404);
    //     }
    //     $cart = $this->cartService->recalculateDiscount($cart, $request);
    //     $this->cartService->getInStockStatus($cart);
    //     $this->cartService->calculateVat($cart);
    //     return response()->json(['cart' => $cart]);
    // }


    public function index(Request $request): JsonResponse
    {
        $cart = $this->cartService->getActiveCart();
    
        if (!$cart) {
         //   Log::info('No active cart found for user ID: ' . ($request->user()->id ?? 'guest'));
    
            return response()->json([
                'cart' => [],
              //  'message' => 'No active cart found. Please add items to your cart.'
            ], 200);
        }
    
        $cart = $this->cartService->recalculateDiscount($cart, $request);
        $this->cartService->getInStockStatus($cart);
        $this->cartService->calculateVat($cart);
    
        return response()->json([
            'cart' => $cart,
            'message' => 'Active cart retrieved successfully.'
        ], 200);
    }



    public function addToCart(AddItemsToCartRequest $request): JsonResponse
    {
        try {
            $cart = $this->cartService->addToCart($request);
            $cart = $this->cartService->recalculateDiscount($cart, $request);
            $this->cartService->getInStockStatus($cart);
            $this->cartService->calculateVat($cart);
            return response()->json(['message' => "Item Added to cart successfully", 'data' => $cart]);
        } catch (Exception $e) {
            return response()->json(['error' => $e->getMessage()], 422);
        }
    }

    public function removeFromCart(Request $request): JsonResponse
    {
        $request->validate([
            'product' => [Rule::requiredIf(fn() => !$request->has('gift_card') || !$request->gift_card), 'exists:products,slug', 'nullable'],
            'variation' => ['nullable', 'exists:product_variations,slug'],
            'gift_card' => [Rule::requiredIf(fn() => !$request->has('product') || !$request->product), 'exists:gift_card_orders,slug', 'nullable'],
            'quantity' => 'required|numeric|min:1',
        ]);

        try {
            list($message, $cart) = $this->cartService->removeFromCart($request);
            if (!empty($cart)) {
                $cart = $this->cartService->recalculateDiscount($cart, $request);
                $this->cartService->getInStockStatus($cart);
                $this->cartService->calculateVat($cart);
            }
            return response()->json(['message' => $message, 'data' => $cart]);
        } catch (Exception $e) {
            return response()->json(['error' => $e->getMessage()], 422);
        }
    }
    
    
    public function clearCart(Request $request): JsonResponse
{
    try {
        $cart = $this->cartService->clearCart($request);

        if (!empty($cart)) {
            $cart = $this->cartService->recalculateDiscount($cart, $request);
            $this->cartService->getInStockStatus($cart);
            $this->cartService->calculateVat($cart);
        }

        return response()->json([
            'message' => 'All items have been removed from your cart.',
            'data' => $cart,
        ]);
    } catch (Exception $e) {
        return response()->json([
            'error' => $e->getMessage(),
        ], 422);
    }
}

    /**
     * @throws Exception
     */
    public function applyDiscount(ApplyDiscountCodeToCartRequest $request): JsonResponse
    {
        $this->cartService->applyDiscount($request);
        return response()->json(['message' => 'Discount applied successfully']);
    }
}
