<?php

namespace App\Services\Business;

use Illuminate\Support\Facades\DB;
use Illuminate\Support\Str;
use App\Traits\GetAuthUserProfileTrait;
use App\Models\BusinessCard;
use App\Models\Storefront;
use App\Traits\DBQueryTrait;
use Illuminate\Support\Facades\Storage;
use Illuminate\Http\JsonResponse;
use Illuminate\Http\UploadedFile;



class BusinessBusinessCardService
{
    use GetAuthUserProfileTrait;
    use DBQueryTrait;

    
     public function getBusinessCardsByBusId($businessId)
    {
        return BusinessCard::where('business_id', $businessId)
            ->with('storefront') 
            ->get();
    }

    public function createBusinessCard(array $data, $storeId): BusinessCard
    {
        // Fetch the storefront details
        $getStoreFrontDetails = Storefront::where('id', $storeId)
            ->where('business_id', request()->user['id'])
            ->first();

        // If no storefront is found, throw an exception or handle it differently
        if (!$getStoreFrontDetails) {
            throw new \Exception('Unauthorized. Storefront not found or does not belong to the user.');
        }

        return DB::transaction(function () use ($data, $storeId, $getStoreFrontDetails) {
            // Create a slug for the business card
            $data['slug'] = (string) Str::uuid();

            // Handle file uploads for logo and image
            $logoPath = isset($data['business_card_logo']) ? $this->storeFile($data['business_card_logo'], 'logos') : null;
            $imagePath = isset($data['image']) ? $this->storeFile($data['image'], 'images') : null;


            // Create a new BusinessCard instance
            // Return the created business card along with the image URLs
            return BusinessCard::create([
                'slug' => $data['slug'],
                'business_card_logo' => $logoPath,
                'business_id' => request()->user['id'],
                'store_id_id' => $storeId,
                'store_name' => $getStoreFrontDetails->name ?? null,
                'store_name_color' => $data['store_name_color'] ?? 'black',
                'store_website' => $data['store_website'] ?? '.com',
//                'store_link' => $getStoreFrontDetails->store_link,
                'store_website_color' => $data['store_website_color'] ?? 'black',
                'store_address' => $data['store_address'] ?? null,
                'store_address_color' => $data['store_address_color'] ?? 'black',
                'card_background_color' => $data['card_background_color'] ?? 'black',
                'image' => $imagePath,
            ]);
        });
    }


private function storeFile($file, $folder)
{
    if ($file instanceof UploadedFile && $file->isValid()) {
        $path = $file->store($folder, 'public');
        return 'https://service.pathpalz.com/service/storage/app/public/' . $path;
    }

    return null;
}






// Update Business Card
    // public function updateBusinessCard(array $data, $storeId, $businessCardSlug)
    // {
    //     // Find the existing business card by ID
    //     $businessCard = BusinessCard::where('slug', $businessCardSlug)
    //         ->where('store_id_id', $storeId)
    //         ->where('business_id', request()->user['id'])
    //         ->first();

    //     if (!$businessCard) {
    //         return response()->json([
    //             'message' => 'Business card not found.'
    //         ], 404);
    //     }

    //     // Handle file uploads and generate URLs
    //     $logoPath = isset($data['business_card_logo']) ? $this->storeFile($data['business_card_logo'], 'logos') : $businessCard->business_card_logo;
    //     $imagePath = isset($data['image']) ? $this->storeFile($data['image'], 'images') : $businessCard->image;

    //     // Update the business card with the new data
    //     $businessCard->update([
    //         'business_card_logo' => $logoPath,
    //         'store_name' => $data['store_name'] ?? $businessCard->store_name,
    //         'store_name_color' => $data['store_name_color'] ?? $businessCard->store_name_color,
    //         'store_website' => $data['store_website'] ?? $businessCard->store_website,
    //         'store_website_color' => $data['store_website_color'] ?? $businessCard->store_website_color,
    //         'store_address' => $data['store_address'] ?? $businessCard->store_address,
    //         'store_address_color' => $data['store_address_color'] ?? $businessCard->store_address_color,
    //         'card_background_color' => $data['card_background_color'] ?? $businessCard->card_background_color,
    //         'image' => $imagePath,
    //     ]);

    //     return $businessCard;
    // }
    
//     public function updateBusinessCard(array $data, $storeId, $businessCardSlug)
// {
//     $userId = request()->user['id'];

//     // Find the business card
//     $businessCard = BusinessCard::where('slug', $businessCardSlug)
//         ->where('store_id_id', $storeId)
//         ->where('business_id', $userId)
//         ->first();

//     if (!$businessCard) {
//         return response()->json([
//             'message' => 'Business card not found.'
//         ], 404);
//     }

//     // Handle file uploads
//     $logoPath = isset($data['business_card_logo']) 
//         ? $this->storeFile($data['business_card_logo'], 'logos') 
//         : $businessCard->business_card_logo;

//     $imagePath = isset($data['image']) 
//         ? $this->storeFile($data['image'], 'images') 
//         : $businessCard->image;

//     // Update the business card
//     $businessCard->update([
//         'business_card_logo'     => $logoPath,
//         'image'                  => $imagePath,
//         'store_name'             => $data['store_name'] ?? $businessCard->store_name,
//         'store_name_color'       => $data['store_name_color'] ?? $businessCard->store_name_color,
//         'store_website'          => $data['store_website'] ?? $businessCard->store_website,
//         'store_website_color'    => $data['store_website_color'] ?? $businessCard->store_website_color,
//         'store_address'          => $data['store_address'] ?? $businessCard->store_address,
//         'store_address_color'    => $data['store_address_color'] ?? $businessCard->store_address_color,
//         'card_background_color'  => $data['card_background_color'] ?? $businessCard->card_background_color,
//     ]);

//     // Update related storefront record
//     $storefront = DB::table('storefronts')
//         ->where('id', $storeId)
//         ->where('business_id', $userId)
//         ->first();

//     if ($storefront) {
//         DB::table('storefronts')
//             ->where('id', $storeId)
//             ->where('business_id', $userId)
//             ->update([
//                 'store_email'        => $data['store_email'] ?? $storefront->store_email,
//                 'owner_name'         => $data['owner_name'] ?? $storefront->owner_name,
//                 'store_phone_number' => $data['store_phone_number'] ?? $storefront->store_phone_number,
//             ]);
//     }

//     // Optionally return updated data
//     $updated = DB::table('business_cards')
//         ->leftJoin('storefronts', function ($join) {
//             $join->on('business_cards.store_id_id', '=', 'storefronts.id')
//                  ->on('business_cards.business_id', '=', 'storefronts.business_id');
//         })
//         ->where('business_cards.id', $businessCard->id)
//         ->select(
//             'business_cards.*',
//             'storefronts.owner_name',
//             'storefronts.store_email',
//             'storefronts.store_phone_number'
//         )
//         ->first();

//     return [
//         'message' => 'Business card and store info updated successfully.',
//         'data' => $updated
//     ];
// }


// public function updateBusinessCard(array $data, $storeId, $businessCardSlug)
// {
//     $userId = request()->user['id'];

//     // Find the business card
//     $businessCard = BusinessCard::where('slug', $businessCardSlug)
//         ->where('store_id_id', $storeId)
//         ->where('business_id', $userId)
//         ->first();

//     if (!$businessCard) {
//         return response()->json([
//             'message' => 'Business card not found.'
//         ], 404);
//     }

//     // Handle file uploads
//     $logoPath = isset($data['business_card_logo']) 
//         ? $this->storeFile($data['business_card_logo'], 'logos') 
//         : $businessCard->business_card_logo;

//     $imagePath = isset($data['image']) 
//         ? $this->storeFile($data['image'], 'images') 
//         : $businessCard->image;

//     // Update the business card
//     $businessCard->update([
//         'business_card_logo'     => $logoPath,
//         'image'                  => $imagePath,
//         'store_name'             => $data['store_name'] ?? $businessCard->store_name,
//         'store_name_color'       => $data['store_name_color'] ?? $businessCard->store_name_color,
//         'store_website'          => $data['store_website'] ?? $businessCard->store_website,
//         'store_website_color'    => $data['store_website_color'] ?? $businessCard->store_website_color,
//         'store_address'          => $data['store_address'] ?? $businessCard->store_address,
//         'store_address_color'    => $data['store_address_color'] ?? $businessCard->store_address_color,
//         'card_background_color'  => $data['card_background_color'] ?? $businessCard->card_background_color,
//     ]);

//     // Update related storefront record
//     $storefront = DB::table('storefronts')
//         ->where('id', $storeId)
//         ->where('business_id', $userId)
//         ->first();

//     if ($storefront) {
//         DB::table('storefronts')
//             ->where('id', $storeId)
//             ->where('business_id', $userId)
//             ->update([
//                 'store_email'        => $data['store_email'] ?? $storefront->store_email,
//                 'owner_name'         => $data['owner_name'] ?? $storefront->owner_name,
//                 'store_phone_number' => $data['store_phone_number'] ?? $storefront->store_phone_number,
//             ]);
//     }

//     // Get updated combined result
//     $updated = DB::table('business_cards')
//         ->leftJoin('storefronts', function ($join) {
//             $join->on('business_cards.store_id_id', '=', 'storefronts.id')
//                  ->on('business_cards.business_id', '=', 'storefronts.business_id');
//         })
//         ->where('business_cards.id', $businessCard->id)
//         ->select(
//             'business_cards.*',
//             'storefronts.owner_name',
//             'storefronts.store_email',
//             'storefronts.store_phone_number'
//         )
//         ->first();

//     // Append image URLs
//     if ($updated) {
//         $baseUrl = 'https://service.pathpalz.com/service/storage/app/public/';
//         $updated->business_card_logo_url = $updated->business_card_logo
//             ? $baseUrl . $updated->business_card_logo
//             : null;

//         $updated->image_url = $updated->image
//             ? $baseUrl . $updated->image
//             : null;
//     }

//     return [
//         'message' => 'Business card and store info updated successfully.',
//         'data' => $updated
//     ];
// }


public function updateBusinessCard(array $data, $storeId, $businessCardSlug, $businessId): array
{
    // Find the business card
    $businessCard = BusinessCard::where('slug', $businessCardSlug)
        ->where('store_id_id', $storeId)
        ->where('business_id', $businessId)
        ->first();

    if (!$businessCard) {
        return [
            'status'  => 404,
            'message' => 'Business card not found.'
        ];
    }

    // Handle file uploads
    $logoPath = isset($data['business_card_logo']) 
        ? $this->storeFile($data['business_card_logo'], 'logos') 
        : $businessCard->business_card_logo;

    $imagePath = isset($data['image']) 
        ? $this->storeFile($data['image'], 'images') 
        : $businessCard->image;

    // Update the business card
    $businessCard->update([
        'business_card_logo'     => $logoPath,
        'image'                  => $imagePath,
        'store_name'             => $data['store_name'] ?? $businessCard->store_name,
        'store_name_color'       => $data['store_name_color'] ?? $businessCard->store_name_color,
        //'store_website'          => $data['store_website'] ?? $businessCard->store_website,
        'store_website_color'    => $data['store_website_color'] ?? $businessCard->store_website_color,
        'store_address'          => $data['store_address'] ?? $businessCard->store_address,
        'store_address_color'    => $data['store_address_color'] ?? $businessCard->store_address_color,
        'card_background_color'  => $data['card_background_color'] ?? $businessCard->card_background_color,
    ]);

    // Update related storefront record
    $storefront = DB::table('storefronts')
        ->where('id', $storeId)
        ->where('business_id', $businessId)
        ->first();

    if ($storefront) {
        DB::table('storefronts')
            ->where('id', $storeId)
            ->where('business_id', $businessId)
            ->update([
                'store_email'        => $data['store_email'] ?? $storefront->store_email,
                'owner_name'         => $data['owner_name'] ?? $storefront->owner_name,
                'store_phone_number' => $data['store_phone_number'] ?? $storefront->store_phone_number,
            ]);
    }

    // Get updated combined result
    $updated = DB::table('business_cards')
        ->leftJoin('storefronts', function ($join) {
            $join->on('business_cards.store_id_id', '=', 'storefronts.id')
                 ->on('business_cards.business_id', '=', 'storefronts.business_id');
        })
        ->where('business_cards.id', $businessCard->id)
        ->select(
            'business_cards.*',
            'storefronts.owner_name',
            'storefronts.store_email',
            'storefronts.store_phone_number'
        )
        ->first();

    // Append image URLs
    if ($updated) {
        $baseUrl = 'https://service.pathpalz.com/service/storage/app/public/';
        $updated->business_card_logo_url = $updated->business_card_logo
            ? $baseUrl . $updated->business_card_logo
            : null;

        $updated->image_url = $updated->image
            ? $baseUrl . $updated->image
            : null;
    }

    return [
        'status'  => 200,
        'message' => 'Business card and store info updated successfully.',
        'data'    => $updated
    ];
}

// Get Business Card
    public function getBusinessCard($businessCardSlug, $storeId)
    {

        $userId = request()->user['id'];

        // Find the existing business card by ID
          $businessCard = DB::table('business_cards')
        ->where('slug', $businessCardSlug)
        ->where('store_id_id', $storeId)
            ->where('business_id', $userId)
            ->first();
            
         //   dd($businessCard);

        if (!$businessCard) {
            return [
                'message' => 'Business card not found.'
            ];
        }

        return [
            'business_card' => $businessCard,
            'business_card_logo_url' => $businessCard->business_card_logo ? 'https://service.pathpalz.com/service/storage/app/public/' . $businessCard->business_card_logo : null,
            'image_url' => $businessCard->image ? 'https://service.pathpalz.com/service/storage/app/public/' . $businessCard->image : null,
        ];
    }


    // public function getBusinessCardsByBusinessId()
    // {
        
    //     // Optional: you can validate if the authenticated user is allowed to access this business_id
    //     $userId = request()->user['id'];
        
    //     // Get all business cards for the business_id
    //     $businessCards = DB::table('business_cards')
    //         ->where('business_id', $userId)
    //         ->get();
            
    //       //  dd($businessCards);
            
    //     if ($businessCards->isEmpty()) {
    //         return [
    //             'message' => 'No business cards foundssss.'
    //         ];
    //     }
    
    
    //     // Append URLs
    //     $businessCards = $businessCards->map(function ($card) {
    //         $card->business_card_logo_url = $card->business_card_logo
    //             ? 'https://service.pathpalz.com/service/storage/app/public/' . $card->business_card_logo
    //             : null;
    
    //         $card->image_url = $card->image
    //             ? 'https://service.pathpalz.com/service/storage/app/public/' . $card->image
    //             : null;
    
    //         return $card;
    //     });
    
    //     return [
    //         'business_cards' => $businessCards
    //     ];
    // }
    
    
    public function getBusinessCardsByBusinessId()
{
    $userId = request()->user['id'];

    // Fetch business cards with related storefront info
    $businessCards = DB::table('business_cards')
        ->leftJoin('storefronts', function ($join) {
            $join->on('business_cards.store_id_id', '=', 'storefronts.id')
                 ->on('business_cards.business_id', '=', 'storefronts.business_id');
        })
        ->where('business_cards.business_id', $userId)
        ->select(
            'business_cards.*',
            'storefronts.owner_name',
            'storefronts.store_email',
            'storefronts.store_phone_number'
        )
        ->get();

    if ($businessCards->isEmpty()) {
        return [
            'message' => 'No business cards found.'
        ];
    }

    // Append URLs
    $businessCards = $businessCards->map(function ($card) {
        $card->business_card_logo_url = $card->business_card_logo
            ? 'https://service.pathpalz.com/service/storage/app/public/' . $card->business_card_logo
            : null;

        $card->image_url = $card->image
            ? 'https://service.pathpalz.com/service/storage/app/public/' . $card->image
            : null;

        return $card;
    });

    return [
        'business_cards' => $businessCards
    ];
}

    



}
