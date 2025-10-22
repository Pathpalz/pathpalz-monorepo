<?php

namespace App\Services;

use App\Enums\OrderStatusEnum;
use App\Http\Requests\ListReviewRequest;
use App\Http\Requests\UserListReviewRequest;
use App\Models\GiftCardOrder;
use App\Models\OrderItem;
use App\Models\Product;
use App\Models\ProductVariation;
use App\Models\Review;
use App\Traits\DBQueryTrait;
use App\Traits\GetAuthUserProfileTrait;
use App\Traits\MediaTrait;
use Exception;
use Illuminate\Database\Eloquent\Model;
use Illuminate\Support\Str;
use Spatie\MediaLibrary\MediaCollections\Exceptions\FileDoesNotExist;
use Spatie\MediaLibrary\MediaCollections\Exceptions\FileIsTooBig;

class ReviewService
{
    use GetAuthUserProfileTrait;
    use DBQueryTrait;
    use MediaTrait;

    public function __construct(AuditTrailService $auditTrailService)
    {
        $this->auditTrailService = $auditTrailService;
    }

    /**
     * @throws Exception
     */
    public function create(array $data): Model
    {
        $dataArray = [
            'slug' => Str::uuid(),
            'title' => $data['title'],
            'message' => $data['message'],
            'rating' => $data['rating'],
            'show_profile' => $data['show_profile'],
            'user_id' => request()->user['id'],
        ];
        if (array_key_exists('product', $data)) {
            $product = Product::query()->where('slug', $data['product'])->firstOrFail();
            if (Review::query()->where('user_id', request()->user['id'])->where('product_id', $product->id)->exists()) {
                throw new Exception("You have already reviewed this product, edit your review.");
            }
            $dataArray['product_id'] = $product->id;
        }
        if (array_key_exists('variation', $data)) {
            $variation = ProductVariation::query()->where('slug', $data['variation'])->firstOrFail();
            if (Review::query()->where('user_id', request()->user['id'])->where('variation_id', $variation->id)->exists()) {
                throw new Exception("You have already reviewed this product, edit your review.");
            }
            $dataArray['variation_id'] = $variation->id;
        }
        if (array_key_exists('gift_card_order_id', $data)) {
            $giftCardOrder = GiftCardOrder::query()->where('slug', $data['gift_card_order_id'])->firstOrFail();
            if (Review::query()->where('user_id', request()->user['id'])->where('gift_card_order_id', $giftCardOrder->id)->exists()) {
                throw new Exception("You have already reviewed this gift card, edit your review.");
            }
            $dataArray['gift_card_order_id'] = $giftCardOrder->id;
        }
        $review = Review::query()->create($dataArray);
        $this->saveModelImageAndVideo($data, $review);
        $review->refresh();
        return $review;
    }

    /**
     * @throws FileDoesNotExist
     * @throws FileIsTooBig
     */
    public function update(Review $review, array $data): Review
    {
        $review->update([
            'title' => $data['title'],
            'message' => $data['message'],
            'rating' => $data['rating'],
            'show_profile' => $data['show_profile'],
        ]);
        $this->saveModelImageAndVideo($data, $review);
        return $review;
    }

    public function removeMedia(Review $review, array $data): bool
    {
        return $this->removeImageOrVideoFromModelRecord($review, $data['id']);
    }

    public function findByIdOrUuid($reviewId)
    {
        return Review::query()->where('id', $reviewId)
            ->orWhere('slug', $reviewId)
            ->where('user_id', request()->user['id'])
            ->with('product')
            ->first();
    }

    public function delete(Review $review): void
    {
        $review->delete();
    }

    // public function getAll(ListReviewRequest|UserListReviewRequest $request): object
    // {
    //     $perPage = $request->input('per_page', 15);
    //     $customer = $request->input('customer');
    //     $product = $request->input('product');

    //     if (is_null($customer) && is_null($product)) {
    //         abort(422, 'Customer or product is required.');
    //     }

    //     $query = Review::query();

    //     if ($customer) {
    //         $query->where('user_id', request()->user['id']);
    //     }
    //     if ($product) {
    //         $query->whereHas('product', function ($query) use ($product) {
    //             $query->where('slug', $product);
    //         });
    //     }
    //     return $query->paginate($perPage);
    // }
    
        public function getAll(ListReviewRequest|UserListReviewRequest $request): object
    {
        $perPage = $request->input('per_page', 15);
        $customer = $request->input('customer');
        $product = $request->input('product');
    
        if (is_null($customer) && is_null($product)) {
            abort(422, 'Customer or product is required.');
        }
    
        $query = Review::query()->with(['user', 'product']); 
        
    
        if ($customer) {
            $query->where('user_id', request()->user['id']);
        }
    
        if ($product) {
            $query->whereHas('product', function ($query) use ($product) {
                $query->where('slug', $product);
            });
        }
    
        return $query->paginate($perPage);
    }


    public function listPendingReviews($request): object
    {
        $perPage = $request->input('per_page', 10);
        $products = OrderItem::query()
            ->whereHas('order', function ($query) {
                $query->where('status', OrderStatusEnum::Delivered_to_Customer->value)
                    ->orWhere('status', OrderStatusEnum::Completed->value);
                $query->where('user_id', request()->user['id']);
            })
            ->whereDoesntHave('product.ratings', function ($query) {
                $query->where('user_id', request()->user['id']);
            })
            ->with(['product', 'variation'])
            ->paginate($perPage);
        $products->transform(function ($item, $key) {
            return collect([
                'product' => $item->product,
                'variation' => $item->variation,
            ]);
        });
        return $products;
    }
}
