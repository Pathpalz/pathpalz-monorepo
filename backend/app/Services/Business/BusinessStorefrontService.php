<?php

namespace App\Services\Business;

use App\Models\Storefront;
use App\Models\Product;
use App\Traits\DBQueryTrait;
use Illuminate\Database\Eloquent\Builder;
use Illuminate\Database\Eloquent\Model;
use Illuminate\Support\Str;
use App\Traits\GetAuthUserProfileTrait;
use Illuminate\Support\Facades\Http;
use Illuminate\Support\Facades\DB;
use Log;
use Exception;


class BusinessStorefrontService
{
    use GetAuthUserProfileTrait;
    use DBQueryTrait;

    /**
     * Create a new storefront and link it to products.
     *
     * @param array $data
     * @return Storefront|string
     * @throws Exception if the user is not authorized or profile verification fails
     */
    public function create(array $data)

    {
        $baseUrl = "https://palzync-frontend.vercel.app";

        return DB::transaction(function () use ($data, $baseUrl) {

            // Check if store_name already exists
            $existingStore = Storefront::where('store_name', $data['store_name'])->first();

            if ($existingStore) {
                return 'Store name already exists';
            }

            // Generate a unique slug
            $data['slug'] = (string) Str::uuid();

            // Construct the store link using the same slug
            $data['store_link'] = $baseUrl . '/' . $data['slug'] . '/' . Str::slug($data['name']);

            // Set the business ID from the authenticated user
            $data['business_id'] = request()->user['id'];

            // Create the storefront with all necessary fields
            $storefront = Storefront::create([
             //   'name' => $data['name'],
              //  'owner_name' => $data['owner_name'],
                'store_name' => $data['store_name'],
                'store_description' => $data['store_description'],
                'business_id' => $data['business_id'],
                'slug' => $data['slug'], 
                'store_link' => $data['store_link'], 
                'store_image' => $data['store_image'] ?? '',
                'store_email' => $data['store_email'], 
                'store_address' => $data['store_address'], 
                'store_phone_number' => $data['store_phone_number'] ?? '',
                'city' => $data['city'],
                'state' => $data['state'],
                'country' => $data['country'],
                'longitude' => $data['longitude'],
                'latitude' => $data['latitude'],
            ]);

            // Attach products if product IDs are provided
            if (!empty($data['product_ids'])) {
                $validIds = Product::whereIn('id', $data['product_ids'])
                    ->where('business_id', $data['business_id'])
                    ->pluck('id')
                    ->toArray();
                $storefront->products()->attach($validIds);
            }

            return $storefront;
        });
    }

    public function update(Storefront $storefront, array $data): Storefront
    {
        return DB::transaction(function () use ($storefront, $data) {
            if (!empty($data['name'])) {
                $data['link'] = url('/store/' . Str::slug($data['name']) . '-' . $storefront->uuid);
            }

            $storefront->update($data);

            if (!empty($data['product_ids'])) {
                $validIds = Product::whereIn('id', $data['product_ids'])
                    ->where('business_id', request()->user['id'])
                    ->pluck('id')
                    ->toArray();
                $storefront->products()->sync($data['product_ids']);
            }

            return $storefront;
        });
    }

    /**
     * Get a specific storefront by its UUID or ID.
     */
    public function findByIdOrUuid($storefrontId)
    {
        return Storefront::query()->where('id', $storefrontId)
            ->orWhere('slug', $storefrontId)
            ->where('business_id', request()->user['id'])
            ->first();
    }

    /**
     * Delete a storefront and detach related products.
     */
    public function delete(Storefront $storefront): void
    {
        DB::transaction(function () use ($storefront) {
            $storefront->products()->detach();
            $storefront->delete();
        });
    }

   public function getAll(bool $withProducts = false, int $perPage = 15)
{
    // Fetch storefronts belonging to the business
    $query = DB::table('storefronts')
        ->where('business_id', request()->user['id']);

    // If products should be included, map each storefront with its related products
    if ($withProducts) {
        return $query->paginate($perPage)->through(function ($storefront) {
            $storefront->products = DB::table('product_storefront')
                ->join('products', 'product_storefront.product_id', '=', 'products.id')
                ->where('product_storefront.storefront_id', $storefront->id)
                ->select('*')
                ->get();

            return $storefront;
        });
    }

    // Return paginated storefronts without products
  //  return $query->paginate($perPage);
    return $query->get();
}


    /**
     * Retrieve a single storefront by its ID with all its products.
     *
     * @param int $id The ID of the storefront.
     * @param string $token The authorization token.
     * @return object The storefront with its products.
     * @throws Exception If the user is not authorized or the storefront is not found.
     */
    public function getById(int $id)
    {
        // Fetch the storefront directly using DB queries
        $storefront = DB::table('storefronts')
            ->where('id', $id)
            ->where('business_id', request()->user['id'])
            ->first();

        if (!$storefront) {
            throw new Exception('Storefront not found or does not belong to the user.');
        }

        // Fetch the products associated with the storefront
        $products = DB::table('product_storefront')
            ->join('products', 'product_storefront.product_id', '=', 'products.id')
            ->where('product_storefront.storefront_id', $id)
            ->select('products.*')
            ->get();

        // Add the products to the storefront object
        $storefront->products = $products;

        return $storefront;
    }


    // public function fetchStorefrontData($url)
    // {

    //     // Fetch storefront details using the slug
    //     $storefront = DB::table('storefronts')
    //         ->where('store_link', $url)
    //         ->where('business_id', request()->user['id'])
    //         ->first();

    //     if (!$storefront) {
    //         return ['storefront' => null, 'store_customizations' => [], 'products' => []];
    //     }

    //     // Fetch customization data from store_customizations table
    //     $storeCustomizations = DB::table('store_customizations')
    //         ->where('business_id', request()->user['id'])
    //         ->where('store_id', $storefront->id)
    //         ->first();

    //     // Fetch products associated with the storefront
    //     $products = DB::table('product_storefront')
    //         ->join('products', 'products.id', '=', 'product_storefront.product_id')
    //         ->where('product_storefront.storefront_id', $storefront->id)
    //         ->select('products.*')
    //         ->get();

    //     return [
    //         'storefront' => $storefront,
    //         'store_customizations' => $storeCustomizations,
    //         'products' => $products,
    //     ];
    // }

// public function fetchStorefrontData($url)
// {
//     $storefront = DB::table('storefronts')
//         ->where('store_link', $url)
//         ->where('business_id', request()->user['id'])
//         ->first();

//     if (!$storefront) {
//         return [
//             'storefront' => null,
//             'store_customizations' => null,
//             'products' => []
//         ];
//     }

//     // Fetch customizations (may return null if not set)
//     $storeCustomizations = DB::table('store_customizations')
//         ->where('store_id', $storefront->id)
//         ->where('business_id', request()->user['id'])
//         ->first();

//     // Fetch products using query builder instead of raw DB::select
//     $products = DB::table('products as p')
//         ->where('p.business_id', request()->user['id'])
//         ->whereExists(function ($query) use ($storefront) {
//             $query->select(DB::raw(1))
//                 ->from('product_storefront as ps')
//                 ->whereColumn('ps.product_id', 'p.id')
//                 ->where('ps.storefront_id', $storefront->id);
//         })
//         ->orWhere('p.business_id', request()->user['id'])
//         ->get();

//     return [
//         'storefront' => $storefront,
//         'store_customizations' => $storeCustomizations,
//         'products' => $products,
//     ];
// }

    public function fetchStorefrontData($url)
    {
        $storefront = Storefront::with('products')
            ->where('store_link', $url)
            ->where('business_id', request()->user['id'])
            ->first();
    
        if (!$storefront) {
            return [
                'storefront' => null,
                'store_customizations' => null,
                'products' => []
            ];
        }
    
        return [
            'storefront' => $storefront,
            'store_customizations' => $storefront->customizations ?? null,
            'products' => $storefront->products,
        ];
    }







}
