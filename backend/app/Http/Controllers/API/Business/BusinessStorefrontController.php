<?php

namespace App\Http\Controllers\API\Business;


use App\Http\Controllers\Controller;
use App\Http\Requests\ListProductRequest;
use App\Http\Requests\StoreRequest;
use App\Http\Requests\UpdateStorefrontRequest;
use App\Models\Product;
use App\Services\Business\BusinessStorefrontService;
use App\Traits\FilterTrait;
use App\Traits\ProductTrait;
use Illuminate\Http\JsonResponse;
use Illuminate\Http\Request;


class BusinessStorefrontController extends Controller
{
    use ProductTrait;

    protected $storefrontService;

    public function __construct(BusinessStorefrontService $storefrontService)
    {
        $this->storefrontService = $storefrontService;
    }



    public function store(StoreRequest $request): JsonResponse
    {
        try {
            $storefront = $this->storefrontService->create($request->validated());

            return response()->json(['storefront' => $storefront], 201);

        } catch (\Exception $e) {
            $status = $e->getMessage() === 'Token is expired or invalid. Please authenticate again.'
                ? 401
                : 403;

            return response()->json(['error' => $e->getMessage()], $status);
        }
    }



    /* Get all storefronts with optional pagination and related products.
    */
    public function index(Request $request): JsonResponse
    {
        $withProducts = filter_var($request->query('with_products', false), FILTER_VALIDATE_BOOLEAN);
        $perPage = (int) $request->query('per_page', 15);

        try {
            // Fetch storefronts with optional products
            $storefronts = $this->storefrontService->getAll($withProducts, $perPage);
            return response()->json($storefronts);
        } catch (\Exception $e) {
            return response()->json(['error' => $e->getMessage()], 400);
        }
    }

    /**
     * Show the details of a specific storefront.
     */
    public function show($storefrontId): JsonResponse
    {
        $storefront = $this->storefrontService->findByIdOrUuid($storefrontId);

        if (!$storefront) {
            return response()->json(['message' => 'Storefront not found.'], 404);
        }

        return response()->json(['storefront' => $storefront]);
    }


    public function update(UpdateStorefrontRequest $request, $storefrontId): JsonResponse
    {
        $storefront = $this->storefrontService->findByIdOrUuid($storefrontId);

        if (!$storefront) {
            return response()->json(['message' => 'Storefront not found.'], 404);
        }

        $storefront = $this->storefrontService->update($storefront, $request->all());

        return response()->json(['storefront' => $storefront]);
    }


    public function productsWithorWithoutStore(ListProductRequest $request)
    {
        // Fetch all products with their storefront details if attached, paginated
        $query = Product::query();
        $this->productFilter($request, $query);
        $products = $query->leftJoin('product_storefront', 'products.id', '=', 'product_storefront.product_id')
            ->where('products.business_id', '=', request()->user['id'])
            ->leftJoin('storefronts', 'product_storefront.storefront_id', '=', 'storefronts.id')
            ->leftJoin('categories', 'products.category_id', '=', 'categories.id')
            ->select(
                'products.*',
                'storefronts.store_name',
                'storefronts.store_description',
                'storefronts.store_link',
                'categoryes.name as category_name'
            )
            ->paginate(10);

        return response()->json(["success" => true, "data" => $products]);
    }


    /**
     * Delete a storefront.
     */
    public function destroy($storefrontId): JsonResponse
    {
        $storefront = $this->storefrontService->findByIdOrUuid($storefrontId);

        if (!$storefront) {
            return response()->json(['message' => 'Storefront not found.'], 404);
        }

        $this->storefrontService->delete($storefront);

        return response()->json(['message' => 'Storefront deleted successfully.']);
    }


    /**

     * Retrieve a single storefront by its ID with products.
     *
     * @param int $id
     * @param string $token
     * @return JsonResponse
     */
    public function getById(Request $request, int $id): JsonResponse
    {
        try {
            // Call the service to fetch the storefront
            $storefront = $this->storefrontService->getById($id);

            return response()->json([
                'success' => true,
                'message' => 'Storefront retrieved successfully.',
                'data' => $storefront,
            ], 200);
        } catch (\Illuminate\Database\Eloquent\ModelNotFoundException $e) {
            return response()->json([
                'success' => false,
                'message' => 'Storefront not found.',
            ], 404);
        } catch (\Exception $e) {
            return response()->json([
                'success' => false,
                'message' => 'An error occurred while retrieving the storefront.',
                'error' => $e->getMessage(),
            ], 500);
        }
    }



    /**
     * Fetch a storefront by slug and its related data.
     */
    // public function getStorefrontBySlug(Request $request)
    // {
    //     $url = $request->url;
    //     $data = $this->storefrontService->fetchStorefrontData($url);

    //     if (!$data['storefront']) {
    //         return response()->json(['success' => false, 'message' => 'Storefront not found.'], 404);
    //     }

    //     return response()->json(['success' => true, 'data' => $data], 200);
    // }
    
    public function getStorefrontBySlugddd(Request $request)
{
    $url = $request->url;
    $userId = request()->user()->id;

    // Fetch storefront
    $storefront = DB::table('storefronts')
        ->where('store_link', $url)
        ->where('business_id', $userId)
        ->first();

    if (!$storefront) {
        return response()->json([
            'success' => false,
            'message' => 'Storefront not found.',
            'data' => [
                'storefront' => null,
                'store_customizations' => null,
                'products' => []
            ]
        ], 404);
    }

    // Fetch store customizations
    $storeCustomizations = DB::table('store_customizations')
        ->where('store_id', $storefront->id)
        ->where('business_id', $userId)
        ->first();

    // Fetch products: either linked via pivot or just by business_id
    $products = DB::table('products as p')
        ->where('p.business_id', $userId)
        ->whereExists(function ($query) use ($storefront) {
            $query->select(DB::raw(1))
                ->from('product_storefront as ps')
                ->whereColumn('ps.product_id', 'p.id')
                ->where('ps.storefront_id', $storefront->id);
        })
        ->orWhere('p.business_id', $userId)
        ->get();

    return response()->json([
        'success' => true,
        'data' => [
            'storefront' => $storefront,
            'store_customizations' => $storeCustomizations,
            'products' => $products,
        ]
    ], 200);
}

}
