<?php

namespace App\Http\Controllers\API\User;

use App\Http\Controllers\Controller;
use App\Http\Requests\ListAuctionRequest;
use App\Services\AuctionService;
use Illuminate\Http\JsonResponse;

class UserAuctionController extends Controller
{
    public function __construct(protected AuctionService $auctionService)
    {}

    /**
     * Display a listing of the resource.
     *
     * @param ListAuctionRequest $request
     * @return JsonResponse
     * @throws \Exception
     */
    public function index(ListAuctionRequest $request): JsonResponse
    {
        return response()->json($this->auctionService->getBuyerAuctions($request));
    }

    /**
     * Display the specified resource.
     *
     * @param $slug
     * @return JsonResponse
     */
    public function show($slug): JsonResponse
    {
        $auction = $this->auctionService->getBuyerSingleAuction($slug);
        if (!$auction) {
            return response()->json(['message' => 'Auction not found.'], 404);
        }

        return response()->json(['auction' => $auction]);
    }
}
