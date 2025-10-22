<?php

namespace App\Services;

use App\Models\BusinessCard;
use App\Models\Storefront;
use Illuminate\Support\Facades\Storage;
use Illuminate\Http\JsonResponse;
use App\Models\User;
use App\Traits\DBQueryTrait;
use App\Traits\GetAuthUserProfileTrait;
use Illuminate\Http\UploadedFile;



class BusinessCardService
{
  
   use GetAuthUserProfileTrait;
   use DBQueryTrait;
    
   
    public function createBusinessCard(array $data, $storeId): array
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
        $data['business_id'] = request()->user['id'];

        // Handle file uploads for logo and image
        $logoPath = isset($data['business_card_logo']) ? $this->storeFile($data['business_card_logo'], 'logos') : null;
        $imagePath = isset($data['image']) ? $this->storeFile($data['image'], 'images') : null;

        // Create a new BusinessCard instance
        $businessCard = BusinessCard::create([
            'slug' => $data['slug'],
            'business_card_logo' => $logoPath,
            'business_id' => request()->user['id'],
            'store_id_id' => $storeId,
            'store_name' => $getStoreFrontDetails->name ?? null,
            'store_name_color' => $data['store_name_color'] ?? 'black',
            'store_website' => $data['store_website'] ?? '.com',
            'store_link' => $getStoreFrontDetails->store_link,
            'store_website_color' => $data['store_website_color'] ?? 'black',
            'store_address' => $data['store_address'] ?? null,
            'store_address_color' => $data['store_address_color'] ?? 'black',
            'card_background_color' => $data['card_background_color'] ?? 'black',
            'image' => $imagePath,
        ]);

        // Fetch user details
     //   $user = User::find(request()->user['id']);

        // Return business card and user details
        return [
            'business_card' => $businessCard,
        ];
    });
}



//   private function storeFile($file, $folder)
// {
//     // Store the file in the specified folder under the 'public' disk
//     if ($file->isValid()) {
//         $path = $file->store($folder, 'public');
//         // Return the full URL based on the $baseUrl
//         return $baseUrl = 'https://service.pathpalz.com/service/storage/app/public/' . $path;
//     }
//     return null;
// }


private function storeFile($file, $folder)
{
    if ($file instanceof UploadedFile && $file->isValid()) {
        $path = $file->store($folder, 'public');
        return 'https://service.pathpalz.com/service/storage/app/public/' . $path;
    }

    return null;
}



// Update Business Card
    public function updateBusinessCard(array $data, $storeId, $businessCardSlug)
    {
        // Find the existing business card by ID
        $businessCard = BusinessCard::where('slug', $businessCardSlug)
            ->where('store_id_id', $storeId)
            ->where('business_id', request()->user['id'])
            ->first();

        if (!$businessCard) {
            return response()->json([
                'message' => 'Business card not found.'
            ], 404);
        }

        // Handle file uploads and generate URLs
        $logoPath = isset($data['business_card_logo']) ? $this->storeFile($data['business_card_logo'], 'logos') : $businessCard->business_card_logo;
        $imagePath = isset($data['image']) ? $this->storeFile($data['image'], 'images') : $businessCard->image;

        // Update the business card with the new data
        $businessCard->update([
            'business_card_logo' => $logoPath,
            'store_name' => $data['store_name'] ?? $businessCard->store_name,
            'store_name_color' => $data['store_name_color'] ?? $businessCard->store_name_color,
            'store_website' => $data['store_website'] ?? $businessCard->store_website,
            'store_website_color' => $data['store_website_color'] ?? $businessCard->store_website_color,
            'store_address' => $data['store_address'] ?? $businessCard->store_address,
            'store_address_color' => $data['store_address_color'] ?? $businessCard->store_address_color,
            'card_background_color' => $data['card_background_color'] ?? $businessCard->card_background_color,
            'image' => $imagePath,
        ]);

        return $businessCard;
    }
    
    public function getBusinessCardsBy($businessId)
{
    $businessCards = BusinessCard::where('business_id', $businessId)
        ->with('storefront')
        ->get();

    if ($businessCards->isEmpty()) {
        // Return empty array instead of error
        return [];
    }

    $grouped = $businessCards->groupBy(function ($card) {
        return $card->storefront->id ?? 'no_storefront';
    });

    $result = $grouped->map(function ($cards, $storefrontId) {
        $storefront = $cards->first()->storefront;

        return [
            'storefront' => $storefront,
            'business_cards' => $cards->makeHidden(['storefront'])
        ];
    })->values();

    return $result;
}
  



}
