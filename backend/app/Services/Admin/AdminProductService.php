<?php

namespace App\Services\Admin;

use App\Models\Product;
use App\Models\User;
use App\Traits\ProductTrait;
use Exception;
use Illuminate\Database\Eloquent\Model;
use Illuminate\Http\Request;

class AdminProductService
{
    use ProductTrait;

    /**
     * @throws Exception
     */
    public function create(Request $data): array
    {
        $business = User::query()->where('id', $data->input('business'))->where('usertype', 'business')->first();
        if (!$business) {
            throw new Exception("Business user not found.");
        }
        return $this->createProduct($data, $business->id);
    }

    /**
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
            ->with(['category:id,name,description', 'subCategory:id,name,description', 'storefronts', 'variations', 'productTags'])
            ->withAvg('ratings', 'rating')
            ->first();
    }

    // public function getAll(Request $request): object
    // {
    //     $status = $request->query('status');
    //     $business = $request->query('business');
    //     $query = Product::query();
    //     $this->productFilter($request, $query);

    //     if (!is_null($status)) {
    //         $query->where('status', '=', (boolean)$status);
    //     }
    //     if ($business) {
    //         $query->where('business_id', '=', $business);
    //     }

    //     return $query->with(['category:id,slug,name,description', 'subCategory:id,slug,name,description',
    //         'storefronts:id,slug,name,store_link', 'variations', 'productTags'])
    //         ->withAvg('ratings', 'rating')
    //         ->paginate($request->query('per_page', 30));
    // }
    
        public function getAll(Request $request): object
    {
        $status = $request->query('status');
        $business = $request->query('business');
    
        $query = Product::query();
        $this->productFilter($request, $query);
    
        if (!is_null($status)) {
            
            $query->where('status', $status);
        }
    
        if ($business) {
            $query->where('business_id', $business);
        }
    
        return $query
            ->with([
                'category:id,slug,name,description',
                'subCategory:id,slug,name,description',
                'storefronts:id,slug,name,store_link',
                'variations',
                'productTags',
            ])
            ->withAvg('ratings', 'rating')
            ->paginate($request->query('per_page', 30));
    }


    public function pendingReview(Request $request): object
    {
        $business = $request->query('business');
        $query = Product::query()->where('is_global', true)
            ->where('status', 'pending_review');
        $this->productFilter($request, $query);

        if ($business) {
            $query->where('business_id', '=', $business);
        }

        return $query->with(['category:id,slug,name,description', 'subCategory:id,slug,name,description',
            'storefronts:id,slug,name,store_link', 'variations', 'productTags'])
            ->paginate($request->query('per_page', 30));
    }
}
