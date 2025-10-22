<?php

namespace App\Traits;

use App\Models\Review;
use Illuminate\Contracts\Pagination\LengthAwarePaginator;

trait ReviewTrait
{
    public function transformCollection($reviews): void
    {
        $reviews->transform(function ($item, $key) {
            if (!$item->show_profile) {
                //TODO::Remove user profile picture
            }
        });
    }

    public function transformSingleReview(Review $review)
    {
        //TODO::Remove user profile picture
    }

    public function getPaginatedFromTrait($request): LengthAwarePaginator
    {
        $perPage = $request->input('per_page', 15);
        $customer = $request->input('customer');
        $product = $request->input('product');
        $variation = $request->input('variation');
        $giftCard = $request->input('gift_card');
        $query = Review::query();

        if ($customer) {
            $query->where('user_id', $customer);
        }
        if ($product) {
            $query->whereHas('product', function ($query) use ($product) {
                $query->where('slug', $product);
            });
        }
        if ($variation) {
            $query->where('variation_id', $variation);
        }
        if ($giftCard) {
            $query->whereHas('giftCardOrder', function ($query) use ($giftCard) {
                $query->where('gift_card_id', $giftCard);
            });
        }
        $query->whereHas('product', function ($query) {
            $query->where('business_id', request()->user['id']);
        });
        $reviews = $query->with('user:id,first_name,last_name')->paginate($perPage);
        self::transformCollection($reviews);
        return $reviews;
    }
}
