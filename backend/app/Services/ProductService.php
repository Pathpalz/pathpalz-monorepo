<?php

namespace App\Services;

use App\Http\Requests\GuestListReviewRequest;
use App\Http\Requests\ListProductRequest;
use App\Models\Product;
use App\Models\OrderItem;
use App\Models\Review;
use App\Traits\ProductTrait;
use Illuminate\Database\Eloquent\Model;


class ProductService
{
    use ProductTrait;

    // public function findByIdOrUuid($productId): Model
    // {
    //     return Product::query()->where('status', '=','active')
    //         ->where('id', $productId)
    //         ->orWhere('slug', $productId)
    //         ->with(['category:id,name,description', 'subCategory:id,name,description', 'storefronts', 'variations', 'productTags'])
    //         ->withAvg('ratings', 'rating')
    //         ->first();
    // }
    
    
    public function findByIdOrUuid($productId): ?Model
{
    return Product::query()
        ->where('status', '=', 'active')
        ->where(function ($query) use ($productId) {
            $query->where('id', $productId)
                  ->orWhere('slug', $productId);
        })
        ->with([
            'category:id,name,description',
            'subCategory:id,name,description',
            'storefronts',
            'variations',
            'productTags'
        ])
        ->withAvg('ratings', 'rating')
        ->first();
}


public function getAllWeb(ListProductRequest $request): object
{
    // Base query: only active products
    $query = Product::query()->where('status', 'active');

    // Apply filters from request
    $this->productFilter($request, $query);

    // Eager load related models and media collection
    return $query->with([
            'category:id,slug,name,description',
            'subCategory:id,slug,name,description',
            'storefronts:id,slug,name,store_link',
            'variations',
            'productTags',
            'media' => function ($q) {
                $q->where('collection_name', 'images');
            }
        ])
        ->withAvg('ratings', 'rating')  
        ->paginate($request->query('per_page', 15)); 
}

    public function getAllWebss(ListProductRequest $request): object
    {
        $query = Product::query()->where('status', '=','active');
        $this->productFilter($request, $query);
        return $query->with(['category:id,slug,name,description', 'subCategory:id,slug,name,description',
            'storefronts:id,slug,name,store_link', 'variations', 'productTags'])
            ->withAvg('ratings', 'rating')
            ->where('status', '=','active')
            ->paginate($request->query('per_page', 15));
    }


//     public function getAllWeb(ListProductRequest $request): object
// {
//     $perPage = $request->query('per_page', 15);
//     $category = $request->query('category');
//     $subCategory = $request->query('sub_category');
//     $minPrice = $request->query('min_price');
//     $maxPrice = $request->query('max_price');
//     $search = $request->query('search');
//     $sort = $request->query('sort_by');
//     $order = $request->query('order', 'asc');

//     $storefrontsQuery = Storefront::query()->with(['products' => function ($query) use (
//         $category, $subCategory, $minPrice, $maxPrice, $search, $sort, $order
//     ) {
//         if ($category) {
//             $query->whereHas('category', function ($q) use ($category) {
//                 $q->where('slug', $category);
//             });
//         }

//         if ($subCategory) {
//             $query->whereHas('subCategory', function ($q) use ($subCategory) {
//                 $q->where('slug', $subCategory);
//             });
//         }

//         if ($minPrice && $maxPrice) {
//             $query->whereBetween('price', [$minPrice, $maxPrice]);
//         }

//         if ($search) {
//             $query->where('name', 'like', '%' . $search . '%');
//         }

//         if ($sort === 'price') {
//             $query->orderBy('price', $order);
//         } elseif ($sort === 'rating') {
//             $query->withAvg('ratings', 'rating')->orderBy('avg_rating', $order);
//         } elseif ($sort === 'brand') {
//             $query->orderBy('brand', $order);
//         } elseif ($sort === 'name') {
//             $query->orderBy('name', $order);
//         }

//         $query->with(['category:id,name', 'subCategory:id,name', 'variations'])
//               ->withAvg('ratings', 'rating');
//     }]);

//     $storefrontsQuery->orderBy('created_at', 'desc');

//     return $storefrontsQuery->paginate($perPage);


// }


    public function getAll(ListProductRequest $request): object
    {
        $query = Product::query()->where('status', '=','active');
        $this->productFilter($request, $query);
        return $query->with(['category:id,slug,name,description', 'subCategory:id,slug,name,description',
            'storefronts:id,slug,name,store_link', 'variations', 'productTags'])
            ->withAvg('ratings', 'rating')
            ->where('status', '=','active')
            ->get(); // Changed from paginate() to get()
    }

    public function guestProductReview(GuestListReviewRequest $request): object
    {
        $perPage = $request->input('per_page', 15);
        $product = $request->input('product');
        $query = Review::query();

        if ($product) {
            $query->whereHas('product', function ($query) use ($product) {
                $query->where('slug', $product);
            });
        }
        return $query->with('user:id,first_name,last_name')->paginate($perPage);
    }


//    /**
//      * Get products also bought by customers who bought the given product.
//      *
//      * @param int $productId
//      * @param int $limit
//      * @return \Illuminate\Support\Collection
//      */
//     public function getAlsoBoughtProducts(int $productId, int $limit = 10)
//     {
//         // Step 1: Get order IDs containing the current product
//         $orderIds = OrderItem::where('product_id', $productId)->pluck('order_id');

//         if ($orderIds->isEmpty()) {
//             return collect();
//         }

//         // Step 2: Get other product IDs from the same orders
//         $alsoBoughtProductIds = OrderItem::whereIn('order_id', $orderIds)
//             ->where('product_id', '!=', $productId)
//             ->selectRaw('product_id, COUNT(*) as frequency')
//             ->groupBy('product_id')
//             ->orderByDesc('frequency')
//             ->limit($limit)
//             ->pluck('product_id');

//         // Step 3: Return the Product models
//         return Product::whereIn('id', $alsoBoughtProductIds)->get();
//     }


   /**
     * Get products also bought by customers who bought the given product.
     *
     * @param int $productId
     * @param int $limit
     * @return \Illuminate\Support\Collection
     */
    public function getAlsoBoughtProducts(int $productId, int $limit = 10)
    {
        // Step 1: Get order IDs containing the current product
        $orderIds = OrderItem::where('product_id', $productId)->pluck('order_id');

        if ($orderIds->isEmpty()) {
            return collect();
        }

        // Step 2: Get other product IDs from the same orders
        $alsoBoughtProductIds = OrderItem::whereIn('order_id', $orderIds)
            ->where('product_id', '!=', $productId)
            ->selectRaw('product_id, COUNT(*) as frequency')
            ->groupBy('product_id')
            ->orderByDesc('frequency')
            ->limit($limit)
            ->pluck('product_id');

        // Step 3: Return the Product models
        return Product::whereIn('id', $alsoBoughtProductIds)->get();
    }




}
