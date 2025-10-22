<?php

namespace App\Services\Admin;

use App\Http\Requests\ListReviewRequest;
use App\Models\Review;
use App\Traits\DBQueryTrait;
use App\Traits\GetAuthUserProfileTrait;
use App\Traits\ReviewTrait;

class AdminReviewService
{
    use GetAuthUserProfileTrait;
    use DBQueryTrait;
    use ReviewTrait;

    public function updateReviewStatus(Review $review, array $data): Review
    {
        $review->update([
            'status' => $data['status'],
        ]);
        return $review;
    }

    public function findByIdOrUuid($reviewId)
    {
        return Review::query()->where('id', $reviewId)
            ->orWhere('slug', $reviewId)
            ->with(['product', 'user:id,first_name,last_name'])
            ->first();
    }

    public function delete(Review $review): void
    {
        $review->delete();
    }

    public function getAll(ListReviewRequest $request): object
    {
        return $this->getPaginatedFromTrait($request);
    }
}
