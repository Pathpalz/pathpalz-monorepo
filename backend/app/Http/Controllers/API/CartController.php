<?php

namespace App\Http\Controllers\API;

use App\Http\Controllers\Controller;
use App\Http\Requests\AddItemsToCartRequest;
use App\Http\Requests\ApplyDiscountCodeToCartRequest;
use App\Http\Requests\GetActiveCartRequest;
use App\Services\Admin\ProductTagActionService;
use App\Services\CartService;
use Exception;
use Illuminate\Http\JsonResponse;
use Illuminate\Http\Request;

class CartController extends Controller
{
    public function __construct(protected CartService $cartService, protected ProductTagActionService $productTagActionService)
    {}

    /**
     * @throws Exception
     */
    // public function index(GetActiveCartRequest $request): JsonResponse
    // {
    //     $cart = $this->cartService->getActiveCart($request);
    //     if (!$cart) {
    //         return response()->json(['cart' => []], 404);
    //     }
    //     $cart = $this->productTagActionService->applyTagActionsToOrder($cart);
    //     return response()->json(['cart' => $cart]);
    // }
    
    
        public function index(GetActiveCartRequest $request): JsonResponse
    {
        $cart = $this->cartService->getActiveCart($request);
    
        if (!$cart) {
          //  \Log::info('No active cart found for user ID: ' . ($request->user()->id ?? 'guest'));
    
            return response()->json([
                'cart' => [],
            //    'message' => 'No active cart found. Please add items to your cart.',
              //  'status' => 'empty'
            ], 200);
        }
    
        $cart = $this->productTagActionService->applyTagActionsToOrder($cart);
    
        return response()->json([
            'cart' => $cart,
            'message' => 'Active cart retrieved successfully.',
            'status' => 'success'
        ], 200);
    }

    

    public function addToCart(AddItemsToCartRequest $request): JsonResponse
    {
        $request->validate([
            "session_id" => "required|nullable|string"
        ]);
        
        try {
            list($cart, $sessionId) = $this->cartService->addToCart($request);
            $cart = $this->productTagActionService->applyTagActionsToOrder($cart);
            return response()->json(['message' => "Item Added to cart successfully", 'session_id' => $sessionId, 'data' => $cart]);
        } catch (Exception $e) {
            return response()->json(['error' => $e->getMessage()], 422);
        }
    }


    public function removeFromCart(Request $request): JsonResponse
    {
        $request->validate([
            'product' => 'required|exists:products,slug',
            'variation' => 'nullable|exists:product_variations,slug',
            'quantity' => 'required|numeric|min:1',
            "session_id" => "required|nullable|string"
        ]);
        try {
            list($message, $cart) = $this->cartService->removeFromCart($request);
            if (!empty($cart)) {
                $cart = $this->productTagActionService->applyTagActionsToOrder($cart);
            }
            return response()->json(['message' => $message, 'data' => $cart]);
        } catch (Exception $e) {
            return response()->json(['error' => $e->getMessage()], 422);
        }
    }
    
    
  public function clearCart(Request $request): JsonResponse
    {
        $request->validate([
            'session_id' => 'required|string',
        ]);
    
        try {
            $cart = $this->cartService->clearCart($request);
    
            return response()->json([
                'message' => 'All items have been removed from the cart.',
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
        $request->validate([
            "session_id" => "sometimes|nullable|string",
        ]);

        $this->cartService->applyDiscount($request);
        return response()->json(['message' => 'Discount applied successfully']);
    }
}
