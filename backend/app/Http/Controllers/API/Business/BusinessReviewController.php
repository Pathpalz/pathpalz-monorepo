<?php

namespace App\Http\Controllers\API\Business;

use App\Http\Controllers\Controller;
use App\Http\Requests\ListReviewRequest;
use App\Services\Business\BusinessReviewService;
use App\Traits\ReviewTrait;
use Illuminate\Http\JsonResponse;

class BusinessReviewController extends Controller
{
    use ReviewTrait;

    public function __construct(protected BusinessReviewService $reviewService)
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
        if (empty($review)) {
            return response()->json(['message' => 'Review not found.'], 404);
        }
        $this->transformSingleReview($review);
        return response()->json($review);
    }
}
