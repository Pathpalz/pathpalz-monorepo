<?php

namespace App\Http\Controllers\API;

use App\Http\Controllers\Controller;
use App\Http\Requests\GuestListReviewRequest;
use App\Http\Requests\ListProductRequest;
use App\Http\Resources\ProductResource;
use App\Services\ProductService;
use App\Models\Product;
use Illuminate\Http\JsonResponse;
use Illuminate\Http\Resources\Json\AnonymousResourceCollection;


class ProductController extends Controller
{
    public function __construct(protected ProductService $productService)
    {}

    public function index(ListProductRequest $request): AnonymousResourceCollection
    {
        return ProductResource::collection($this->productService->getAll($request));
    }

    public function indexWeb(ListProductRequest $request): AnonymousResourceCollection
    {
        return ProductResource::collection($this->productService->getAllWeb($request));
    }


    // public function indexWeb(ListProductRequest $request): JsonResponse
    // {
    //     $storefronts = $this->productService->getAllWeb($request);
    //     return response()->json([
    //         'message' => 'Storefronts with products fetched successfully',
    //         'data' => $storefronts
    //     ]);
    // }


    /**
     * Display the specified resource.
     *
     * @param $slug
     * @return ProductResource|JsonResponse
     */
    public function show($slug): ProductResource|JsonResponse
    {
        $product = $this->productService->findByIdOrUuid($slug);
        if (!$product) {
            return response()->json(['message' => 'Product not found.'], 404);
        }

        return new ProductResource($product);
    }

    public function productReviews(GuestListReviewRequest $request): JsonResponse
    {
        $reviews = $this->productService->guestProductReview($request);
        return response()->json($reviews);
    }

       /**
     * Show also bought products for a given product.
     */
    public function alsoBought($slug)
    {
        // Find the product by its slug
        $product = Product::where('slug', $slug)->first();

        // Check if product exists
        if (!$product) {
            return response()->json([
                'error' => 'Product not found'
            ], 404);
        }

        // Get the "also bought" products
        $recommended = $this->productService->getAlsoBoughtProducts($product->id);

        // Return the response
        return response()->json([
            'product_id' => $product->id,
            'also_bought' => $recommended
        ]);
    }
}
