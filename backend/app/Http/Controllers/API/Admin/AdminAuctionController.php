<?php

namespace App\Http\Controllers\API\Admin;

use App\Http\Controllers\Controller;
use App\Http\Requests\AddImageRequest;
use App\Http\Requests\AdminListAuctionRequest;
use App\Http\Requests\AdminStoreAuctionRequest;
use App\Http\Requests\AdminUpdateAuctionRequest;
use App\Http\Requests\AuctionStatisticsRequest;
use App\Http\Requests\RemoveImageRequest;
use App\Http\Requests\StoreAuctionRequest;
use App\Http\Requests\UpdateAuctionRequest;
use App\Models\Auction;
use App\Services\Admin\AdminAuctionService;
use Exception;
use Illuminate\Http\JsonResponse;
use Illuminate\Http\Request;

class AdminAuctionController extends Controller
{
    public function __construct(protected AdminAuctionService $auctionService)
    {}

    /**
     * Display a listing of the resource.
     *
     * @param AdminListAuctionRequest $request
     * @return JsonResponse
     */
    public function index(AdminListAuctionRequest $request): JsonResponse
    {
        return response()->json($this->auctionService->getAll($request));
    }

    public function statistics(AuctionStatisticsRequest $request): JsonResponse
    {
        return response()->json($this->auctionService->getStatistics($request));
    }

    /**
     * @throws Exception
     */
    public function getFilters(Request $request): JsonResponse
    {
        return response()->json($this->auctionService->getFilters());
    }

    /**
     *
     * @param AdminStoreAuctionRequest $request
     * @return JsonResponse
     */
    public function store(AdminStoreAuctionRequest $request): JsonResponse
    {
        try {
            $auction = $this->auctionService->create($request);
            return response()->json(['message' => "Auction created successfully", 'data' => $auction], 201);
        } catch (Exception $e) {
            return response()->json(['error' => $e->getMessage()], 422);
        }
    }

    /**
     * Display the specified resource.
     *
     * @param $slug
     * @return JsonResponse
     */
    public function show($slug, $businessId): JsonResponse
    {
        $auction = $this->auctionService->findByIdOrUuid($slug, $businessId);
        if (!$auction) {
            return response()->json(['message' => 'Auction not found.'], 404);
        }

        return response()->json(['auction' => $auction]);
    }

    /**
     * Update the specified resource in storage.
     *
     * @param AdminUpdateAuctionRequest $request
     * @param Auction $auction
     * @return JsonResponse
     */
    public function update(AdminUpdateAuctionRequest $request, $auction): JsonResponse
    {
        $auction = $this->auctionService->findByIdOrUuid($auction, $request->input('business'));
        if (!$auction) {
            return response()->json(['message' => 'Auction not found.'], 404);
        }

        try {
            $auction = $this->auctionService->update($auction, $request);
            return response()->json(['message' => "Auction updated successfully", 'data' => $auction]);
        } catch (Exception $e) {
            return response()->json(['error' => $e->getMessage()], 422);
        }
    }

    public function removeImage(RemoveImageRequest $request, Auction $auction): JsonResponse
    {
        try {
            $deleted = $this->auctionService->removeImage($auction, $request->validated());
            if (!$deleted) {
                return response()->json(['error' => 'Image not found.'], 404);
            }
            return response()->json(['message' => "Image deleted successfully"]);
        } catch (Exception $e) {
            return response()->json(['error' => $e->getMessage()], 422);
        }
    }

    public function addImage(AddImageRequest $request, Auction $auction): JsonResponse
    {
        try {
            $addedImages = $this->auctionService->addImage($auction, $request->validated());
            if (!$addedImages) {
                return response()->json(['error' => 'One or more images could not be added, please try again.'], 422);
            }
            return response()->json(['message' => "Images added successfully"]);
        } catch (Exception $e) {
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
    public function destroy(string $slug, $businessId): JsonResponse
    {
        $auction = $this->auctionService->findByIdOrUuid($slug, $businessId);
        if (!$auction) {
            return response()->json(['message' => 'Auction not found.'], 404);
        }

        $this->auctionService->delete($auction);
        return response()->json([
            'message' => 'Auction deleted successfully.',
            'removed_slug' => $slug
        ]);
    }
}
