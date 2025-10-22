<?php

namespace App\Http\Controllers\API\Admin;

use App\Http\Controllers\Controller;
use App\Http\Requests\ListReviewRequest;
use App\Http\Requests\UpdateReviewStatusRequest;
use App\Services\Admin\AdminReviewService;
use App\Traits\ReviewTrait;
use Illuminate\Http\JsonResponse;

class AdminReviewController extends Controller
{
    use ReviewTrait;

    public function __construct(protected AdminReviewService $reviewService)
    {}

    public function index(ListReviewRequest $request): JsonResponse
    {
        $reviews = $this->reviewService->getAll($request);
        return response()->json($reviews);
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
        $this->transformSingleReview($review);
        return response()->json($review);
    }

    /**
     * Remove the specified resource from storage.
     *
     * @param string $slug
     * @return JsonResponse
     */
    public function destroy(string $slug): JsonResponse
    {
        $review = $this->reviewService->findByIdOrUuid($slug);
        if (!$review) {
            return response()->json(['message' => 'Review not found.'], 404);
        }
        $this->reviewService->delete($review);
        return response()->json(['message' => "Review deleted successfully"]);
    }

    public function updateReviewStatus(UpdateReviewStatusRequest $request, string $slug): JsonResponse
    {
        $review = $this->reviewService->findByIdOrUuid($slug);
        if (!$review) {
            return response()->json(['message' => 'Review not found.'], 404);
        }
        $this->reviewService->updateReviewStatus($review, $request->validated());
        $status = $review->status ? 'approved' : 'disapproved';
        return response()->json(['message' => "Review $status successfully"]);
    }
}
