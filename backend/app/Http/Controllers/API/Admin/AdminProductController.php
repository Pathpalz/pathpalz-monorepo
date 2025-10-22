<?php

namespace App\Http\Controllers\API\Admin;

use App\Http\Controllers\Controller;
use App\Http\Requests\AddImageRequest;
use App\Http\Requests\AddProductToStoreFrontRequest;
use App\Http\Requests\ExcelFileImportRequest;
use App\Http\Requests\ListProductRequest;
use App\Http\Requests\RemoveImageRequest;
use App\Http\Requests\StoreProductRequest;
use App\Http\Resources\ProductResource;
use App\Models\Product;
use App\Models\User;
use App\Services\Admin\AdminProductService;
use App\Services\StorefrontService;
use Exception;
use Illuminate\Http\JsonResponse;
use Illuminate\Http\Request;
use Illuminate\Http\Resources\Json\AnonymousResourceCollection;
use Illuminate\Support\Facades\Storage;
use Illuminate\Validation\Rule;
use Symfony\Component\HttpFoundation\StreamedResponse;

class AdminProductController extends Controller
{
    public function __construct(protected AdminProductService $productService)
    {}

    // public function index(ListProductRequest $request): AnonymousResourceCollection
    // {
    //     $request->validate([
    //         'status' => ['sometimes', 'nullable', 'boolean', Rule::in(Product::STATUS)],
    //         'business' => 'sometimes|nullable|integer|exists:users,id',
    //     ]);
    //     $products = $this->productService->getAll($request);
    //     return ProductResource::collection($products);
    // }
    
            public function index(ListProductRequest $request): AnonymousResourceCollection
        {
            $request->validate([
                'status' => ['sometimes', 'nullable', Rule::in(Product::STATUS)],
                'business' => 'sometimes|nullable|integer|exists:users,id',
            ]);
        
            $products = $this->productService->getAll($request);
        
            return ProductResource::collection($products);
        }

    /**
     *
     * @param StoreProductRequest $request
     * @return JsonResponse
     */
    public function store(StoreProductRequest $request): JsonResponse
    {
        $request->validate([
            'business' => "required|exists:users,id",
        ]);
        try {
            list($message, $product) = $this->productService->create($request);
            return response()->json(['message' => $message, 'data' => new ProductResource($product)], 201);
        } catch (\Exception $e) {
            return response()->json(['error' => $e->getMessage()], 422);
        }
    }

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

    public function getFilters(): JsonResponse
    {
        $businessUsers = User::query()
            ->where('usertype', '=', 'business')
            ->selectRaw("CONCAT(first_name, ' ', last_name) AS name, id")
            ->get();
        return response()->json(['business' => $businessUsers]);
    }

    /**
     * Update the specified resource in storage.
     *
     * @param StoreProductRequest $request
     * @param Product $product
     * @return JsonResponse
     */
    public function update(StoreProductRequest $request, Product $product): JsonResponse
    {
        try {
            list($message, $product) = $this->productService->update($product, $request->validated());
            return response()->json(['message' => $message, 'data' => new ProductResource($product)]);
        } catch (\Exception $e) {
            return response()->json(['error' => $e->getMessage()], 422);
        }
    }

    public function addOrRemoveTags(Request $request): JsonResponse
    {
        $request->validate([
            'product_tags' => 'nullable|array',
            'product_tags.*' => 'exists:product_tags,id',
            'products' => 'required|array',
            'products.*' => 'exists:products,slug',
        ]);

        foreach ($request->input('products') as $product)
        {
            $product = Product::query()->where('slug', '=', $product)->first();
            if ($product) {
                if ($request->has('product_tags')) {
                    $product->productTags()->sync($request->input('product_tags'));
                } else {
                    $product->productTags()->detach();
                }
            }
        }
        return response()->json(['message' => "Product tags updated successfully"]);
    }

    public function addToStoreFront(AddProductToStoreFrontRequest $request, Product $product): JsonResponse
    {
        try {
            $product = $this->productService->findByIdOrUuid($request->input('product'));
            if (!$product) {
                return response()->json(['message' => 'Product not found.'], 404);
            }
            $storeFrontService = new StorefrontService();
            $storeFront = $storeFrontService->findByIdOrUuid($request->input('storefront'));
            if (!$storeFront) {
                return response()->json(['message' => 'Storefront not found.'], 404);
            }
            if (!is_null($product->country) && !is_null($storeFront->country) && $product->country !== $storeFront->country) {
                return response()->json(['message' => 'Product and Storefront must be in the same country.'], 422);
            }
            $this->productService->addToStoreFront($product, $storeFront);
            return response()->json(['message' => "Product added to store successfully"]);
        } catch (\Exception $e) {
            return response()->json(['error' => $e->getMessage()], 422);
        }
    }

    /**
     * Remove the specified resource from storage.
     *
     * @param string $slug
     * @return JsonResponse
     * @throws Exception
     */
    public function destroy(string $slug): JsonResponse
    {
        $product = $this->productService->findByIdOrUuid($slug);
        if (empty($product)) {
            return response()->json(['message' => 'Product not found.'], 404);
        }

        $this->productService->delete($product);
        return response()->json(['message' => "Product deleted successfully"]);
    }

    public function getExcelFile(Request $request): StreamedResponse|JsonResponse
    {
        try {
            list($filePath, $fileName) = $this->productService->getExcelFile();
            return Storage::download($filePath, $fileName);
        } catch (\Exception $e) {
            return response()->json(['error' => $e->getMessage()]);
        }
    }

    public function import(ExcelFileImportRequest $request): JsonResponse
    {
        try {
            $message = $this->productService->import($request->file('file'));
            return response()->json(['message' => "Product import completed. {$message}"]);
        } catch (\Exception $e) {
            return response()->json(['error' => $e->getMessage()]);
        }
    }

    public function removeImage(RemoveImageRequest $request, Product $product): JsonResponse
    {
        try {
            $deleted = $this->productService->removeImage($product, $request->validated());
            if (!$deleted) {
                return response()->json(['error' => 'Image not found.'], 404);
            }
            return response()->json(['message' => "Image deleted successfully"]);
        } catch (Exception $e) {
            return response()->json(['error' => $e->getMessage()], 422);
        }
    }

    public function addImage(AddImageRequest $request, Product $product): JsonResponse
    {
        try {
            $addedImages = $this->productService->addImage($product, $request->validated());
            if (!$addedImages) {
                return response()->json(['error' => 'One or more images could not be added, please try again.'], 422);
            }
            return response()->json(['message' => "Images added successfully"]);
        } catch (Exception $e) {
            return response()->json(['error' => $e->getMessage()], 422);
        }
    }

    public function pendingReview(ListProductRequest $request): JsonResponse
    {
        $request->validate([
            'business' => 'sometimes|nullable|integer|exists:users,id',
        ]);
        $products = $this->productService->pendingReview($request);
        return response()->json($products);
    }

    public function singleReview($slug): JsonResponse
    {
        $product = $this->productService->findByIdOrUuid($slug);
        if (!$product->is_global || $product->status !== 'pending_review') {
            return response()->json(['message' => 'Product not found.'], 404);
        }
        return response()->json($product);
    }

    public function submitReview(Request $request, $product): JsonResponse
    {
        $product = $this->productService->findByIdOrUuid($product);
        if (!$product->is_global || $product->status !== 'pending_review') {
            return response()->json(['message' => 'This product is not pending review.'], 404);
        }

        $validatedData = $request->validate([
            'reviewed_price' => 'required|numeric|min:0',
        ]);

        $product->reviewed_price = $validatedData['reviewed_price'];
        $product->status = 'active';
        $product->save();
        $product->refresh();
        $product->load(['category:id,name,description', 'subCategory:id,name,description', 'storefronts', 'variations', 'productTags']);

        return response()->json(['message' => 'Product reviewed successfully.', 'product' => $product]);
    }
}
