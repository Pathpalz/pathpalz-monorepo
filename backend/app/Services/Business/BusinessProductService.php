<?php

namespace App\Services\Business;

use App\Http\Requests\ListProductRequest;
use App\Http\Requests\StoreProductRequest;
use App\Models\Product;
use App\Traits\CurrencyTrait;
use App\Traits\DBQueryTrait;
use App\Traits\GetAuthUserProfileTrait;
use App\Traits\ProductTrait;
use Exception;
use Illuminate\Database\Eloquent\Model;
use Illuminate\Http\Request;
use Spatie\MediaLibrary\MediaCollections\Exceptions\FileDoesNotExist;
use Spatie\MediaLibrary\MediaCollections\Exceptions\FileIsTooBig;

class BusinessProductService
{
    use GetAuthUserProfileTrait;
    use DBQueryTrait;
    use ProductTrait;
    use CurrencyTrait;


    /**
     * @throws Exception
     */
    public function create(StoreProductRequest $data): array
    {
        return $this->createProduct($data, request()->user['id']);
    }

    /**
     * @throws FileDoesNotExist
     * @throws FileIsTooBig
     * @throws Exception
     */
    public function update(Product $product, array $data): array
    {
        return $this->updateProduct($product, $data);
    }

    public function findByIdOrUuid($productId): Model
    {
        return Product::query()->where('id', $productId)
            ->orWhere('slug', $productId)
            ->where('business_id', request()->user['id'])
            ->with(['category:id,name,description', 'subCategory:id,name,description', 'storefronts', 'variations', 'productTags'])
            ->withAvg('ratings', 'rating')
            ->first();
    }

    // public function getAll(ListProductRequest $request): object
    // {
    //     $query = Product::query();
    //     $this->productFilter($request, $query);
    //     return $query->where('business_id', request()->user['id'])
    //         ->with(['category:id,slug,name,description', 'subCategory:id,slug,name,description',
    //             'storefronts:id,slug,name,store_link', 'variations', 'productTags'])
    //         ->withAvg('ratings', 'rating')
    //         ->paginate($request->query('per_page', 15));
    // }
    
    
    public function getAll(ListProductRequest $request): object
{
    $query = Product::query();
    $this->productFilter($request, $query);

    return $query->where('business_id', request()->user['id'])
        ->with([
            'category:id,slug,name,description',
            'subCategory:id,slug,name,description',
            'storefronts:id,slug,name,store_link',
            'variations',
            'productTags'
        ])
        ->withAvg('ratings', 'rating')
        ->withSum('orderItems as ordered_quantity', 'quantity') 
        ->paginate($request->query('per_page', 15));
}


    public function listOrderedProducts(Request $request): object
    {
        $query = Product::query();
        $this->productFilter($request, $query);
        return $query->select('id', 'slug', 'name', 'sku', 'price', 'category_id', 'sub_category_id', 'currency')
            ->whereHas('orderItems')
            ->where('business_id', request()->user['id'])
            ->with(['category:id,slug,name,description', 'subCategory:id,slug,name,description',
                'orders:orders.id,slug,order_number,total_price,status'. 'productTags'])
            ->withAvg('ratings', 'rating')
            ->withCount('orderItems')
            ->paginate($request->query('per_page', 15));
    }

    public function AnOrderedProductDetails($slug): object
    {
        return Product::query()->where('id', $slug)
            ->orWhere('slug', $slug)
            ->select('id', 'slug', 'name', 'sku', 'price', 'category_id', 'sub_category_id', 'currency')
            ->whereHas('orderItems')
            ->where('business_id', request()->user['id'])
            ->with([
                    'productTags',
                    'category:id,name,description',
                    'subCategory:id,name,description',
                    'storefronts:id,slug,name', 'variations:slug,product_id,color,size,price',
                    'orderItems:product_id,quantity,order_id,price',
                    'orderItems.order:id,order_number,status,user_id,delivery_date',
                    'orderItems.order.user:id,first_name,last_name,email,phone_number,country']
            )->withAvg('ratings', 'rating')
            ->withCount('orderItems')
            ->first();
    }
}
