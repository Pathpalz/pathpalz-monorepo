<?php

namespace App\Http\Controllers\API;

use App\Http\Controllers\Controller;
use App\Http\Requests\ListAuctionCategoryRequest;
use App\Services\AuctionCategoryService;
use Illuminate\Http\JsonResponse;

class AuctionCategoryController extends Controller
{
    public function __construct(protected AuctionCategoryService $auctionCategoryService)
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
}
