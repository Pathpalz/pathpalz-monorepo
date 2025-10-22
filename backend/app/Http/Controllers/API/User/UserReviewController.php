<?php

namespace App\Http\Controllers\API\User;

use App\Http\Controllers\Controller;
use App\Http\Requests\RemoveImageRequest;
use App\Http\Requests\StoreReviewRequest;
use App\Http\Requests\UserListReviewRequest;
use App\Models\Review;
use App\Services\ReviewService;
use Exception;
use Illuminate\Http\JsonResponse;
use Illuminate\Http\Request;

class UserReviewController extends Controller
{
    public function __construct(protected ReviewService $reviewService)
    {}

    public function index(UserListReviewRequest $request): JsonResponse
    {
        return response()->json($this->reviewService->getAll($request));
    }

    public function listPendingReviews(Request $request): JsonResponse
    {
        $request->validate(['per_page' => 'nullable|integer|min:5']);
        return response()->json($this->reviewService->listPendingReviews($request));
    }

    /**
     *
     * @param StoreReviewRequest $request
     * @return JsonResponse
     */
    public function store(StoreReviewRequest $request): JsonResponse
    {
        try {
            $review = $this->reviewService->create($request->validated());
            return response()->json(['message' => "Review submitted successfully", 'data' => $review], 201);
        } catch (Exception $e) {
            return response()->json(['error' => $e->getMessage()], 422);
        }
    }

    /**
     * Display the specified resource.
     *
     * @param string $review
     * @return JsonResponse
     */
    public function show(string $review): JsonResponse
    {
        $review = $this->reviewService->findByIdOrUuid($review);
        if (!$review) {
            return response()->json(['message' => 'Review not found.'], 404);
        }
        return response()->json($review);
    }

    /**
     * Update the specified resource in storage.
     *
     * @param StoreReviewRequest $request
     * @param string $review
     * @return JsonResponse
     */
    public function update(StoreReviewRequest $request, string $review): JsonResponse
    {
        try {
            $review = $this->reviewService->findByIdOrUuid($review);
            if (!$review) {
                return response()->json(['message' => 'Review not found.'], 404);
            }
            $review = $this->reviewService->update($review, $request->validated());
            return response()->json(['message' => "Review updated successfully", 'data' => $review]);
        } catch (Exception $e) {
            return response()->json(['error' => $e->getMessage()], 422);
        }
    }

    public function removeMedia(RemoveImageRequest $request, Review $review): JsonResponse
    {
        try {
            $deleted = $this->reviewService->removeMedia($review, $request->validated());
            if (!$deleted) {
                return response()->json(['error' => 'Media not found.'], 404);
            }
            return response()->json(['message' => "Media deleted successfully"]);
        } catch (Exception $e) {
            return response()->json(['error' => $e->getMessage()], 422);
        }
    }
}
