<?php

namespace App\Http\Controllers\API\Business;

use App\Http\Controllers\Controller;
use App\Http\Requests\ListAuctionBidRequest;
use App\Models\Auction;
use App\Services\Business\BusinessAuctionBidService;
use App\Services\Business\BusinessAuctionService;
use Illuminate\Http\JsonResponse;

class BusinessAuctionBidController extends Controller
{
    public function __construct(protected BusinessAuctionBidService $auctionBidService, protected BusinessAuctionService $auctionService)
    {}

    /**
     * Display a listing of the resource.
     *
     * @param ListAuctionBidRequest $request
     * @param Auction $auction
     * @return JsonResponse
     */
    public function index(ListAuctionBidRequest $request, $auction): JsonResponse
    {
        $auction = $this->auctionService->findByIdOrUuid($auction);
        if (!$auction) {
            return response()->json(['message' => 'Auction not found.'], 404);
        }

        return response()->json($this->auctionBidService->getAll($request, $auction->id));
    }

    /**
     * Display the specified resource.
     *
     * @param $slug
     * @return JsonResponse
     */
    public function show($slug): JsonResponse
    {
        $auctionBid = $this->auctionBidService->findByIdOrUuid($slug);
        if (!$auctionBid) {
            return response()->json(['message' => 'Auction Bid not found.'], 404);
        }

        return response()->json(['auction_bid' => $auctionBid]);
    }
}
