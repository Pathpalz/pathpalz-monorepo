<?php

namespace App\Http\Controllers\API\Admin;

use App\Http\Controllers\Controller;
use App\Http\Requests\ListAuctionCategoryRequest;
use App\Http\Requests\StoreCategoryRequest;
use App\Services\Admin\AdminAuctionCategoryService;
use Exception;
use Illuminate\Http\JsonResponse;

class AdminAuctionCategoryController extends Controller
{
    public function __construct(protected AdminAuctionCategoryService $auctionCategoryService)
    {}

    /**
     * Display a listing of the resource.
     *
     * @param ListAuctionCategoryRequest $request
     * @return JsonResponse
     */
    public function index(ListAuctionCategoryRequest $request): JsonResponse
    {
        $auction_categories = $this->auctionCategoryService->getAll($request->query('per_page', 15));
        return response()->json($auction_categories);
    }

    /**
     *
     * @param StoreCategoryRequest $request
     * @return JsonResponse
     * @throws Exception
     */
    public function store(StoreCategoryRequest $request): JsonResponse
    {
        try{
            $auction_category = $this->auctionCategoryService->create($request->validated());
            return response()->json(['message' => "Category created successfully", 'data' => $auction_category], 201);
        } catch (Exception $e) {
            return response()->json(['error' => $e->getMessage()], 422);
        }
    }

    /**
     * Display the specified resource.
     *
     * @param string $auction_category
     * @return JsonResponse
     */
    public function show(string $auction_category): JsonResponse
    {
        $auction_category = $this->auctionCategoryService->findByIdOrUuid($auction_category);
        if (!$auction_category) {
            return response()->json(['message' => 'Auction Category not found.'], 404);
        }
        return response()->json($auction_category);
    }

    /**
     * Update the specified resource in storage.
     *
     * @param StoreCategoryRequest $request
     * @param string $auction_category
     * @return JsonResponse
     */
    public function update(StoreCategoryRequest $request, string $auction_category): JsonResponse
    {
        try {
            $auction_category = $this->auctionCategoryService->findByIdOrUuid($auction_category);
            if (!$auction_category) {
                return response()->json(['message' => 'Auction Category not found.'], 404);
            }
            $auction_category = $this->auctionCategoryService->update($auction_category, $request->validated());
            return response()->json(['message' => "Auction Category updated successfully", 'data' => $auction_category]);
        } catch (Exception $e) {
            return response()->json(['error' => $e->getMessage()], 422);
        }
    }

    /**
     * Remove the specified resource from storage.
     *
     * @param string $slug
     * @return JsonResponse
     */
    public function destroy(string $slug): JsonResponse
    {
        $auction_category = $this->auctionCategoryService->findByIdOrUuid($slug);
        if (!$auction_category) {
            return response()->json(['message' => 'Auction Category not found.'], 404);
        }
        $this->auctionCategoryService->delete($auction_category);
        return response()->json(['message' => "Auction Category deleted successfully"]);
    }
}
