<?php

namespace App\Services\Business;

use App\Http\Requests\ListReviewRequest;
use App\Models\Product;
use App\Models\Review;
use App\Traits\DBQueryTrait;
use App\Traits\GetAuthUserProfileTrait;
use App\Traits\ReviewTrait;
use Exception;
use Illuminate\Support\Str;

class BusinessReviewService
{
    use GetAuthUserProfileTrait;
    use DBQueryTrait;
    use ReviewTrait;

    /**
     * @throws Exception
     */
    public function create(array $data, Product $product): Review
    {
        return Review::updateOrCreate([
            'user_id' => request()->user['id'],
            'product_id' => $product->id,
        ], [
            'slug' => Str::uuid(),
            'title' => $data['title'],
            'message' => $data['message'],
            'rating' => $data['rating'],
        ]);
    }

    public function update(Review $review, array $data): Review
    {
        $review->update([
            'title' => $data['title'],
            'message' => $data['message'],
            'rating' => $data['rating'],
        ]);
        return $review;
    }

    public function updateReviewStatus(Review $review, array $data): Review
    {
        $review->update([
            'status' => $data['status'],
        ]);
        return $review;
    }

    public function findByIdOrUuid($reviewId): Review
    {
        return Review::where('id', $reviewId)
            ->orWhere('slug', $reviewId)
            ->with(['product', 'user:id,first_name,last_name'])
            ->whereHas('product', function ($query) {
                $query->where('business_id', request()->user['id']);
            })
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
