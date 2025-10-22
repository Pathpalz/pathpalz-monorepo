<?php

namespace App\Http\Controllers\API\User;

use App\Http\Controllers\Controller;
use App\Http\Requests\ListAuctionBidRequest;
use App\Http\Requests\SetBidAmountRequest;
use App\Http\Requests\StoreBidRequest;
use App\Http\Requests\UpdateBidRequest;
use App\Models\Auction;
use App\Services\AuctionBidService;
use Illuminate\Http\JsonResponse;

class UserAuctionBidController extends Controller
{
    public function __construct(protected AuctionBidService $auctionBidService)
    {}

    /**
     * Display a listing of the resource.
     *
     * @param ListAuctionBidRequest $request
     * @param Auction $auction
     * @return JsonResponse
     */
    public function index(ListAuctionBidRequest $request, Auction $auction): JsonResponse
    {
        return response()->json($this->auctionBidService->getAll($request, $auction->id));
    }

    public function store(StoreBidRequest $request, Auction $auction): JsonResponse
    {
        try {
            list($auctionBid, $message) = $this->auctionBidService->placeBid($request, $auction);
            return response()->json(['message' => $message, 'data' => $auctionBid], 201);
        } catch (\Exception $e) {
            return response()->json(['error' => $e->getMessage()], 422);
        }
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

    public function setBidAmount(SetBidAmountRequest $request, $auctionBid): JsonResponse
    {
        $auctionBid = $this->auctionBidService->findByIdOrUuid($auctionBid);
        try {
            list($auctionBid, $message)  = $this->auctionBidService->setBidAmount($request, $auctionBid);
            return response()->json(['message' => $message, 'data' => $auctionBid], 200);
        } catch (\Exception $e) {
            return response()->json(['error' => $e->getMessage()], 422);
        }
    }

    public function update(UpdateBidRequest $request, $auctionBid): JsonResponse
    {
        $auctionBid = $this->auctionBidService->findByIdOrUuid($auctionBid);
        try {
            list($auctionBid, $message)  = $this->auctionBidService->update($request, $auctionBid);
            return response()->json(['message' => $message, 'data' => $auctionBid], 200);
        } catch (\Exception $e) {
            return response()->json(['error' => $e->getMessage()], 422);
        }
    }
}
