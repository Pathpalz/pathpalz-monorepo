<?php

namespace App\Http\Controllers\API\Admin;

use App\Http\Controllers\Controller;
use App\Models\GiftCard;
use App\Models\Product;
use App\Models\Storefront;
use Illuminate\Http\JsonResponse;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\DB;
use Log;


class AdminController extends Controller
{
    /**
     * Retrieve all storefronts with optional pagination and associated products.
     *
     * @param Request $request
     * @return JsonResponse
     */
    public function getAllStorefrontAndProducts(Request $request): JsonResponse
    {
        $withProducts = filter_var($request->query('with_products', false), FILTER_VALIDATE_BOOLEAN);
        $perPage = (int) $request->query('per_page', 15);

        try {
            $storefrontQuery = DB::table('storefronts');

            if ($withProducts) {
                $storefronts = $storefrontQuery->paginate($perPage)->through(function ($storefront) {
                    $storefront->products = DB::table('product_storefront')
                        ->join('products', 'product_storefront.product_id', '=', 'products.id')
                        ->where('product_storefront.storefront_id', $storefront->id)
                        ->select('*')
                        ->get();

                    return $storefront;
                });

                return response()->json($storefronts);
            }

            $storefronts = $storefrontQuery->paginate($perPage);

            return response()->json($storefronts);
        } catch (\Exception $e) {
            return response()->json([
                'error' => 'An error occurred while fetching storefronts.',
                'details' => $e->getMessage()
            ], 400);
        }
    }



    /**
     * Show the details of a specific storefront.
     *
     * @param string|int $storefrontId
     * @return JsonResponse
     */
    public function showAllStorefrontById(Request $request, $storefrontId): JsonResponse
    {
        $storefront = Storefront::where('id', $storefrontId)
            ->orWhere('slug', $storefrontId)
            ->first();

        if (!$storefront) {
            return response()->json(['message' => 'Storefront not found.'], 404);
        }

        return response()->json(['storefront' => $storefront]);
    }

    /**
     * Get a storefront by its ID.
     *
     * @param int $id
     * @param string $token
     * @return Storefront
     */

    public function getById(int $slug): Storefront
    {
        return Storefront::with('products')->findOrFail($slug);
    }




    /**
     * Get all gift cards with their storefront details and pagination.
     *
     * @param Request $request
     * @return JsonResponse
     */
    public function getAdminTransactions(Request $request): JsonResponse
    {
        try {
           // Determine pagination limit
            $perPage = (int) $request->query('per_page', 15);

            // Fetch paginated gift cards with their storefront details
            $giftCards = GiftCard::with('storefront')->paginate($perPage);

            // Return response with gift cards and storefront details
            return response()->json([
                'success' => true,
                'message' => 'Gift cards retrieved successfully.',
                'data' => $giftCards,
            ], 200);
        } catch (\Exception $e) {
            // Handle errors and return response
            Log::error('Error fetching gift cards: ' . $e->getMessage());

            return response()->json([
                'success' => false,
                'message' => 'An error occurred while fetching gift cards.',
                'error' => $e->getMessage(),
            ], 400);
        }
    }
   
    
    //   public function getAllGiftCards(Request $request): JsonResponse
    // {
    //     $request->validate([
    //         'occasion' => 'nullable|exists:occasions,id',
    //         'platform_wide' => 'nullable|boolean',
    //         'status' => 'nullable|string|in:active,inactive',
    //     ]);
    
    //     try {
    //         $perPage = (int) $request->query('per_page', 15);
    //         $occasion = $request->query('occasion');
    //         $platform_wide = $request->query('platform_wide');
    //         $status = $request->query('status');
    
    //         $query = GiftCard::with('occassion'); 
    
    //         if ($occasion) {
    //             $query->where('occasion_id', $occasion);
    //         }
    
    //         if (isset($platform_wide)) {
    //             $query->where('is_platform_wide', (bool) $platform_wide);
    //         }
    
    
    //         if ($status === 'active') {
    //             $query->where('is_active', true);
    //         } elseif ($status === 'inactive') {
    //             $query->where('is_active', false);
    //         }
    
    //         $giftCards = $query->orderBy('created_at', 'desc')->paginate($perPage);
    
    //         return response()->json($giftCards);
    //     } catch (\Exception $e) {
    //         return response()->json(['error' => 'An error occurred: ' . $e->getMessage()], 400);
    //     }
    // }
    
    public function getAllGiftCards(Request $request): JsonResponse
{
    // Validate query parameters
    $request->validate([
        'occasion' => 'nullable|exists:occasions,id',
        'platform_wide' => 'nullable|boolean',
        'status' => 'nullable|string|in:active,inactive',
        'per_page' => 'nullable|integer|min:1'
    ]);

    try {
        $perPage = (int) $request->query('per_page', 15);
        $occasion = $request->query('occasion');
        $platform_wide = $request->query('platform_wide');
        $status = $request->query('status');

        // Eager load relations: occasion + storefronts
        $query = GiftCard::with(['occassion', 'storefronts']);

        // Apply filters
        if ($occasion) {
            $query->where('occasion_id', $occasion);
        }

        if (isset($platform_wide)) {
            $query->where('is_platform_wide', (bool)$platform_wide);
        }

        if ($status === 'active') {
            $query->where('is_active', true);
        } elseif ($status === 'inactive') {
            $query->where('is_active', false);
        }

        // Paginate results
        $giftCards = $query->orderBy('created_at', 'desc')->paginate($perPage);

        // Transform each gift card
        $giftCards->getCollection()->transform(function ($giftCard) {
            return [
                'id' => $giftCard->id,
                'name' => $giftCard->name,
                'description' => $giftCard->description,
                'amount' => $giftCard->amount,
                'currency' => $giftCard->currency,
                'code' => $giftCard->code,
                'is_active' => $giftCard->is_active,
                'is_platform_wide' => $giftCard->is_platform_wide,
                'expiration_date' => $giftCard->expiration_date,
                'images' => $giftCard->images,
                'occasion' => $giftCard->occassion,
                'storefronts' => $giftCard->storefronts, 
            ];
        });

        return response()->json($giftCards);

    } catch (\Exception $e) {
        return response()->json(['error' => 'An error occurred: ' . $e->getMessage()], 400);
    }
}




    /**
     * Get all active gift cards with pagination.
     */
    public function getActiveGiftCards(Request $request): JsonResponse
    {
        try {
            $perPage = (int) $request->query('per_page', 15);
            $activeGiftCards = GiftCard::where('is_active', true)->paginate($perPage);

            return response()->json($activeGiftCards);
        } catch (\Exception $e) {
            return response()->json(['error' => 'An error occurred: ' . $e->getMessage()], 400);
        }
    }


    /**
     * Get all gift cards for a specific user with pagination.
     */
    public function getGiftCardsByStore(Request $request, $storeId): JsonResponse
    {
        try {
            $business = Storefront::where('id', $storeId)->first();
            if (!$business) {
                return response()->json(['error' => "Storefront not found"]);
            }
            $perPage = (int) $request->query('per_page', 15);

            // Fetch user's gift cards
            $userGiftCards = GiftCard::whereHas('storefronts', function($query) use($storeId){
                $query->where('id', $storeId);
            })->paginate($perPage);

            // Return user details along with gift cards
            return response()->json([
                'storefront-details' => [
                    'id' => $business->id,
                    'store_name' => $business->store_name,
                    'store_link' => $business->store_link,
                    'owner_name' => $business->owner_name,
                ],
                'gift_cards' => $userGiftCards,
            ]);
        } catch (\Exception $e) {
            return response()->json(['error' => 'An error occurred: ' . $e->getMessage()], 400);
        }
    }


    public function getAllProducts(Request $request): JsonResponse
    {
        $perPage = (int) $request->query('per_page', 15);

        $products = Product::paginate($perPage);

        return response()->json($products);
    }


    /**
     * Get all active products.
     */
    public function getActiveProducts(Request $request): JsonResponse
    {
        $perPage = (int) $request->query('per_page', 15);

        $activeProducts = Product::where('status', 'active')->paginate($perPage);

        return response()->json($activeProducts);
    }

    /**
     * Get products by business ID.
     */
    public function getProductsByBusiness(Request $request, $businessId): JsonResponse
    {
        $perPage = (int) $request->query('per_page', 15);

        $businessProducts = Product::where('business_id', $businessId)->paginate($perPage);

        return response()->json($businessProducts);
    }



    /**
     * Fetch all orders with their order items and product details.
     *
     * @return \Illuminate\Http\JsonResponse
     */
    public function getAllOrders()
    {
        // Fetch all orders
        $orders = DB::table('orders')
            ->leftJoin('order_items', 'orders.id', '=', 'order_items.order_id')
            ->leftJoin('products', 'order_items.product_id', '=', 'products.id')
            ->select(
                'orders.id as order_id',
                'orders.slug as order_slug',
                'orders.order_number',
                'orders.sub_total',
                'orders.shipping_cost',
                'orders.gift_card_amount',
                'orders.total_price',
                'orders.currency',
                'orders.status',
                'orders.created_at as order_created_at',
                'orders.updated_at as order_updated_at',
                'order_items.id as order_item_id',
                'order_items.quantity',
                'order_items.price as item_price',
                'order_items.created_at as item_created_at',
                'products.id as product_id',
                'products.name as product_name',
                'products.sku as product_sku',
                'products.description as product_description',
                'products.price as product_price',
                'products.qty as product_quantity',
                'products.status as product_status',
                'products.created_at as product_created_at',
                'products.updated_at as product_updated_at'
            )
            ->orderBy('orders.created_at', 'desc')
            ->get();

        // Check if there are orders
        if ($orders->isEmpty()) {
            return response()->json(['message' => 'No orders found.'], 404);
        }

        // Transform data into a structured response
        $result = $orders->groupBy('order_id')->map(function ($orderGroup) {
            $firstOrder = $orderGroup->first();

            return [
                'order_id' => $firstOrder->order_id,
                'order_slug' => $firstOrder->order_slug,
                'order_number' => $firstOrder->order_number,
                'sub_total' => $firstOrder->sub_total,
                'shipping_cost' => $firstOrder->shipping_cost,
                'gift_card_amount' => $firstOrder->gift_card_amount,
                'total_price' => $firstOrder->total_price,
                'currency' => $firstOrder->currency,
                'status' => $firstOrder->status,
                'created_at' => $firstOrder->order_created_at,
                'updated_at' => $firstOrder->order_updated_at,
                'order_items' => $orderGroup->map(function ($item) {
                    return [
                        'order_item_id' => $item->order_item_id,
                        'quantity' => $item->quantity,
                        'item_price' => $item->item_price,
                        'created_at' => $item->item_created_at,
                        'product' => [
                            'product_id' => $item->product_id,
                            'name' => $item->product_name,
                            'sku' => $item->product_sku,
                            'description' => $item->product_description,
                            'price' => $item->product_price,
                            'quantity' => $item->product_quantity,
                            'status' => $item->product_status,
                            'created_at' => $item->product_created_at,
                            'updated_at' => $item->product_updated_at,
                        ],
                    ];
                })->filter(), // Filter out items without products
            ];
        })->values();

        return response()->json(['orders' => $result], 200);
    }




}
