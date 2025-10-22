<?php

namespace App\Http\Controllers\API\Business;

use App\Http\Controllers\Controller;
use App\Http\Requests\AddImageRequest;
use App\Http\Requests\AddProductToStoreFrontRequest;
use App\Http\Requests\ExcelFileImportRequest;
use App\Http\Requests\ListProductRequest;
use App\Http\Requests\RemoveImageRequest;
use App\Http\Requests\StoreProductRequest;
use App\Http\Requests\UpdateProductRequest;
use App\Http\Resources\ProductResource;
use App\Models\Product;
use App\Services\Business\BusinessProductService;
use App\Services\StorefrontService;
use App\Traits\CurrencyTrait;
use Exception;
use Illuminate\Http\JsonResponse;
use Illuminate\Http\Request;
use Illuminate\Http\Resources\Json\AnonymousResourceCollection;
use Illuminate\Support\Facades\Storage;
use Symfony\Component\HttpFoundation\StreamedResponse;
use Illuminate\Support\Facades\Log;



class BusinessProductController extends Controller
{
    use CurrencyTrait;

    public function __construct(
        protected BusinessProductService $productService,
        protected StorefrontService $storeFrontService
    ) {}

    public function index(ListProductRequest $request): AnonymousResourceCollection
    {
        return ProductResource::collection($this->productService->getAll($request));
    }

    /**
     *
     * @param StoreProductRequest $request
     * @return JsonResponse
     */
    public function store(StoreProductRequest $request): JsonResponse
    {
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

    /**
     * Update the specified resource in storage.
     *
     * @param UpdateProductRequest $request
     * @param Product $product
     * @return JsonResponse
     */
    public function update(UpdateProductRequest $request, $product): JsonResponse
    {
        try {
            $product = $this->productService->findByIdOrUuid($product);
            if (!$product) {
                return response()->json(['message' => 'Product not found.'], 404);
            }
            list($message, $product) = $this->productService->update($product, $request->validated());
            return response()->json(['message' => $message, 'data' => new ProductResource($product)]);
        } catch (\Exception $e) {
            return response()->json(['error' => $e->getMessage()], 422);
        }
    }

    // public function addToStoreFront(AddProductToStoreFrontRequest $request, Product $product): JsonResponse
    // {
    //     try {
    //         $product = $this->productService->findByIdOrUuid($request->input('product'));
    //         if (!$product) {
    //             return response()->json(['message' => 'Product not found.'], 404);
    //         }
    //         $storeFrontService = new StorefrontService();
    //         $storeFront = $storeFrontService->findByIdOrUuid($request->input('storefront'));
    //         if (!$storeFront) {
    //             return response()->json(['message' => 'Storefront not found.'], 404);
    //         }
    //         if (!is_null($product->country) && !is_null($storeFront->country) && $product->country !== $storeFront->country) {
    //             return response()->json(['message' => 'Product and Storefront must be in the same country.'], 422);
    //         }
    //         $this->productService->addToStoreFront($product, $storeFront);
    //         return response()->json(['message' => "Product added to store successfully"]);
    //     } catch (\Exception $e) {
    //         return response()->json(['error' => $e->getMessage()], 422);
    //     }
    // }
    
    
    public function addToStoreFront(AddProductToStoreFrontRequest $request): JsonResponse
    {
        try {
            // Get product
            $product = $this->productService->findByIdOrUuid($request->input('product'));
            if (!$product) {
                return response()->json(['message' => 'Product not found.'], 404);
            }

            // Get storefront
            $storeFront = $this->storeFrontService->findByIdOrUuid($request->input('storefront'));
            if (!$storeFront) {
                return response()->json(['message' => 'Storefront not found.'], 404);
            }

            // Validate same country
            if (!is_null($product->country) && !is_null($storeFront->country) && $product->country !== $storeFront->country) {
                return response()->json(['message' => 'Product and Storefront must be in the same country.'], 422);
            }


            // Attach product to storefront pivot
            $product->storefronts()->syncWithoutDetaching([$storeFront->id]);

            return response()->json(['message' => "Product added to storefront successfully"]);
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
        if (!$product) {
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

    public function listOrderedProducts(ListProductRequest $request): JsonResponse
    {
        try {
            return response()->json($this->productService->listOrderedProducts($request));
        } catch (Exception $e) {
            return response()->json(['error' => $e->getMessage()], 422);
        }
    }

    public function AnOrderedProductDetails($slug): JsonResponse
    {
        $productWithDetails = $this->productService->AnOrderedProductDetails($slug);
        if (!$productWithDetails) {
            return response()->json(['message' => 'Product not found.'], 404);
        }

        return response()->json(['data' => $productWithDetails]);
    }
}
