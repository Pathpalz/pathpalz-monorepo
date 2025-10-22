<?php

namespace App\Http\Controllers\API;

use App\Http\Controllers\Controller;
use App\Http\Requests\ListAuctionRequest;
use App\Services\AuctionService;
use Exception;
use Illuminate\Http\JsonResponse;
use Illuminate\Http\Request;

class AuctionController extends Controller
{
    public function __construct(protected AuctionService $auctionService)
    {}

    /**
     * Display a listing of the resource.
     *
     * @param ListAuctionRequest $request
     * @return JsonResponse
     */
    public function index(ListAuctionRequest $request): JsonResponse
    {
        return response()->json($this->auctionService->getAll($request));
    }

    /**
     * @throws Exception
     */
    public function getFilters(Request $request): JsonResponse
    {
        return response()->json($this->auctionService->getFilters());
    }

    /**
     * Display the specified resource.
     *
     * @param $slug
     * @return JsonResponse
     */
    public function show($slug): JsonResponse
    {
        $auction = $this->auctionService->findByIdOrUuid($slug);
        if (!$auction) {
            return response()->json(['message' => 'Auction not found.'], 404);
        }

        return response()->json(['auction' => $auction]);
    }
}
