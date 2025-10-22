<?php

namespace App\Http\Controllers\API\User;

use App\Http\Controllers\Controller;
use App\Http\Requests\ListWishlistRequest;
use App\Http\Requests\StoreWishlistRequest;
use App\Services\WishlistService;
use Exception;
use Illuminate\Http\JsonResponse;

class UserWishlistController extends Controller
{
    public function __construct(protected WishlistService $wishlistService)
    {}

    /**
     * Display a listing of the resource.
     *
     * @param ListWishlistRequest $request
     * @return JsonResponse
     */
    public function index(ListWishlistRequest $request): JsonResponse
    {
        $wishlists = $this->wishlistService->getAll($request);
        return response()->json($wishlists);
    }

    /**
     *
     * @param StoreWishlistRequest $request
     * @return JsonResponse
     * @throws Exception
     */
    public function store(StoreWishlistRequest $request): JsonResponse
    {
        try {
            $wishlist = $this->wishlistService->create($request->validated());
            return response()->json(['message' => "Product added to wishlist successfully", 'data' => $wishlist], 201);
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
        $wishlist = $this->wishlistService->findByIdOrUuid($slug);
        if (!$wishlist) {
            return response()->json(['message' => 'Wishlist Item not found.'], 404);
        }
        $this->wishlistService->delete($wishlist);
        return response()->json(['message' => "Item as been removed from wishlist successfully"]);
    }
}
