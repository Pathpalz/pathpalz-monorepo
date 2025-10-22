<?php

namespace App\Services;

use App\Models\Storefront;
use Exception;
use Illuminate\Support\Facades\DB;

class StorefrontService
{
    /**
     * Get a specific storefront by its UUID or ID.
     * @throws Exception
     */
    public function findByIdOrUuid($storefrontId, $withProducts = false)
    {
        $storefront = Storefront::query()
            ->where('id', $storefrontId)
            ->orWhere('slug', $storefrontId)
            ->first();

        if (!$storefront) {
           return $storefront;
        }

        if ($withProducts) {
            // Fetch the products associated with the storefront
            $products = DB::table('product_storefront')
                ->join('products', 'product_storefront.product_id', '=', 'products.id')
                ->where('product_storefront.storefront_id', $storefrontId)
                ->select('products.*')
                ->get();

            // Add the products to the storefront object
            $storefront->products = $products;
        } else {
            $storefront->products = collect([]);
        }

        return $storefront;
    }

    // public function fetchStorefrontData($url)
    // {
    //     // Find the storefront that matches the exact provided URL
    //     $storefront = DB::table('storefronts')
    //         ->where('store_link', $url)
    //         ->limit(1)
    //         ->first();

    //     // If no storefront found, return empty structures
    //     if (!$storefront) {
    //         return [
    //             'storefront' => null,
    //             'store_customizations' => [],
    //             'products' => []
    //         ];
    //     }

    //     // Get customization specific to this storefront
    //     $storeCustomizations = DB::table('store_customizations')
    //         ->where('store_id', $storefront->id)
    //         ->first();
            
    //         $products = DB::table('product_storefront')
    //     ->join('products', 'products.id', '=', 'product_storefront.product_id') 
    //     ->where('product_storefront.storefront_id', $storefront->id)
    //     ->select('products.*')
    //     ->get();

    //     return [
    //         'storefront' => $storefront,
    //         'store_customizations' => $storeCustomizations,
    //         'products' => $products
    //     ];
    // }
    
    
    
        public function fetchStorefrontData($url)
    {
        // Find the storefront with relationships eager loaded
        $storefront = Storefront::with([
            'products' => function ($query) {
                $query->with(['media', 'business', 'category', 'subCategory']);
            }
        ])
        ->where('store_link', $url)
        ->first();
    
        // If no storefront found
        if (!$storefront) {
            return [
                'storefront' => null,
                'store_customizations' => [],
                'products' => []
            ];
        }
    
        // Get customization for this storefront
        $storeCustomizations = \DB::table('store_customizations')
            ->where('store_id', $storefront->id)
            ->first();
    
        return [
            'storefront' => $storefront,
            'store_customizations' => $storeCustomizations,
            'products' => $storefront->products
        ];
    }


    
//   public function fetchStorefrontData($url)
// {
//     // Find the storefront by URL
//     $storefront = \App\Models\Storefront::where('store_link', $url)->first();

//     // If no storefront found, return empty structures
//     if (!$storefront) {
//         return [
//             'storefront' => null,
//             'store_customizations' => [],
//             'products' => []
//         ];
//     }

//     // Get customization specific to this storefront
//     $storeCustomizations = \App\Models\StoreCustomization::where('store_id', $storefront->id)->first();

//     // Get products linked to this storefront and belonging to the same business
//     $products = $storefront->products()
//         ->where('products.business_id', $storefront->business_id)
//         ->get();

//     return [
//         'storefront' => $storefront,
//         'store_customizations' => $storeCustomizations,
//         'products' => $products
//     ];
// }


}
