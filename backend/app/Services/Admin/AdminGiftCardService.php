<?php
namespace App\Services\Admin;



use App\Models\GiftCard;
use App\Models\GiftCardOrder;
use App\Models\GiftCardUser;
use Exception;
use Illuminate\Database\Eloquent\Builder;
use Illuminate\Database\Eloquent\Model;
use Illuminate\Support\Facades\Log;
use Illuminate\Support\Str;
use App\Traits\GetAuthUserProfileTrait;
use Illuminate\Validation\ValidationException;
use Illuminate\Support\Facades\Storage;
use App\Models\GiftCardLimit;



class AdminGiftCardService
{
    use GetAuthUserProfileTrait;


    // public function createGiftCard(array $data)
    // {
        
    //     Log::info('Auth guard user check', [
    // 'auth_user' => auth()->user(),
    // 'request_user' => request()->user(),
    //     ]);
    //     $creatorId = request()->user()['id']; 
    //     Log::info('Creator ID: ' . $creatorId);
    
    //     try {
    //         // Only admins can create gift cards
    //         if (request()->user()['usertype'] !== 'platform') {
    //             throw new Exception('Only admins are allowed to create gift cards.');
    //         }
    
    //         // Validate storefront_id rules
    //         if (($data['is_platform_wide'] ?? false) === false && empty($data['storefront_id'])) {
    //             throw ValidationException::withMessages([
    //                 'storefront_id' => ['storefront_id is required when is_platform_wide is false.'],
    //             ]);
    //         }
    //         if (($data['is_platform_wide'] ?? false) === true && !empty($data['storefront_id'])) {
    //             throw ValidationException::withMessages([
    //                 'storefront_id' => ['storefront_id should not be provided when is_platform_wide is true.'],
    //             ]);
    //         }
    
    //         // Normalize images
    //         $imagePaths = [];
    //         if (!empty($data['images']) && is_array($data['images'])) {
    //             foreach ($data['images'] as $image) {
    //                 if ($image instanceof \Illuminate\Http\UploadedFile) {
    //                     $path = $image->store('giftcards', 'public');
    //                     $imagePaths[] = Storage::url($path);
    //                 } else {
    //                     $imagePaths[] = $image;
    //                 }
    //             }
    //         }
    
    //         // Create card
    //         $giftCard = GiftCard::create([
    //             'name' => $data['name'],
    //             'occasion_id' => $data['occasion_id'] ?? null,
    //             'expiration_date' => $data['expiration_date'] ?? null,
    //             'description' => $data['description'] ?? null,
    //             'amount' => isset($data['amount']) ? (float) $data['amount'] : null,
    //             'currency' => $data['currency'] ?? 'USD',
    //             'creator_id' => $creatorId,
    //             'code' => strtoupper(Str::random(10)),
    //             'is_active' => $data['is_active'] ?? true,
    //             'is_platform_wide' => $data['is_platform_wide'] ?? false,
    //             'images' => $imagePaths,
    //         ]);
    
    //         // Attach storefronts (ensure it's an array)
    //         if (!empty($data['storefront_id']) && ($data['is_platform_wide'] ?? false) === false) {
    //             $giftCard->storefronts()->sync((array) $data['storefront_id']);
    //             Log::info('Attached storefronts: ', (array) $data['storefront_id']);
    //         }
    
    //         return $giftCard;
    
    //     } catch (Exception $e) {
    //         Log::error('Error creating gift card: ' . $e->getMessage());
    //         throw $e;
    //     }
    // }
    
    
//     public function createGiftCard(array $data)
// {
//     try {
//         // Extract the token from the request
//         $token = request()->bearerToken();
//         if (!$token) {
//             throw new \Exception('Authorization token is missing.');
//         }

//         // Use your trait to get the authenticated user profile
//         $userProfile = $this->getAuthUserProfile($token);
//         $creatorId = $userProfile['id'];

//         Log::info('Creator Profile', $userProfile);

//         // Only admins can create gift cards
//         if ($userProfile['usertype'] !== 'platform') {
//             throw new \Exception('Only admins are allowed to create gift cards.');
//         }

//         // Validate storefront_id rules
//         if (($data['is_platform_wide'] ?? false) === false && empty($data['storefront_id'])) {
//             throw ValidationException::withMessages([
//                 'storefront_id' => ['storefront_id is required when is_platform_wide is false.'],
//             ]);
//         }
//         if (($data['is_platform_wide'] ?? false) === true && !empty($data['storefront_id'])) {
//             throw ValidationException::withMessages([
//                 'storefront_id' => ['storefront_id should not be provided when is_platform_wide is true.'],
//             ]);
//         }

//         // Normalize images
//         $imagePaths = [];
//         if (!empty($data['images']) && is_array($data['images'])) {
//             foreach ($data['images'] as $image) {
//                 if ($image instanceof \Illuminate\Http\UploadedFile) {
//                     $path = $image->store('giftcards', 'public');
//                     $imagePaths[] = Storage::url($path);
//                 } else {
//                     $imagePaths[] = $image;
//                 }
//             }
//         }

//         // Create gift card
//         $giftCard = GiftCard::create([
//             'name' => $data['name'],
//             'occasion_id' => $data['occasion_id'] ?? null,
//             'expiration_date' => $data['expiration_date'] ?? null,
//             'description' => $data['description'] ?? null,
//             'amount' => isset($data['amount']) ? (float)$data['amount'] : null,
//             'currency' => $data['currency'] ?? 'USD',
//             'creator_id' => $creatorId,
//             'code' => strtoupper(Str::random(10)),
//             'is_active' => $data['is_active'] ?? true,
//             'is_platform_wide' => $data['is_platform_wide'] ?? false,
//             'images' => $imagePaths,
//         ]);

//         // Attach storefronts
//         // if (!empty($data['storefront_id']) && ($data['is_platform_wide'] ?? false) === false) {
//         //     $giftCard->storefronts()->sync((array)$data['storefront_id']);
//         //     Log::info('Attached storefronts: ', (array)$data['storefront_id']);
//         // }
//         if (!empty($data['storefront_id']) && ($data['is_platform_wide'] ?? false) === false) {
//             $giftCard->storefronts()->attach((array)$data['storefront_id']);
//             Log::info('Attached storefronts: ', (array)$data['storefront_id']);
//         }

//         return $giftCard;

//     } catch (Exception $e) {
//         Log::error('Error creating gift card: ' . $e->getMessage());
//         throw $e;
//     }
// }

public function createGiftCard(array $data)
{
    try {
        // Extract the token from the request
        $token = request()->bearerToken();
        if (!$token) {
            throw new \Exception('Authorization token is missing.');
        }

        // Get authenticated user profile
        $userProfile = $this->getAuthUserProfile($token);
        $creatorId = $userProfile['id'];
        Log::info('Creator Profile', $userProfile);

        // Only admins can create gift cards
        if ($userProfile['usertype'] !== 'platform') {
            throw new \Exception('Only admins are allowed to create gift cards.');
        }

        // Validate storefront_id rules
        if (($data['is_platform_wide'] ?? false) === false && empty($data['storefront_id'])) {
            throw ValidationException::withMessages([
                'storefront_id' => ['storefront_id is required when is_platform_wide is false.'],
            ]);
        }
        if (($data['is_platform_wide'] ?? false) === true && !empty($data['storefront_id'])) {
            throw ValidationException::withMessages([
                'storefront_id' => ['storefront_id should not be provided when is_platform_wide is true.'],
            ]);
        }

        // Normalize images (handle UploadedFile, base64, or URL)
        $imagePaths = [];
        if (!empty($data['images']) && is_array($data['images'])) {
            foreach ($data['images'] as $image) {
                // File upload
                if ($image instanceof \Illuminate\Http\UploadedFile) {
                    $path = $image->store('giftcards', 'public');
                    $imagePaths[] = Storage::url($path);

                // Base64 image
                } elseif (is_string($image) && str_contains($image, 'base64')) {
                    $exploded = explode(',', $image);
                    $decoded = base64_decode($exploded[1] ?? '');
                    $extension = 'png'; 
                    if (preg_match('/data:image\/(\w+);base64/', $exploded[0], $matches)) {
                        $extension = $matches[1];
                    }
                    $fileName = 'giftcards/' . uniqid() . '.' . $extension;
                    Storage::disk('public')->put($fileName, $decoded);
                    $imagePaths[] = Storage::url($fileName);

                // URL
                } elseif (is_string($image)) {
                    $imagePaths[] = $image;
                }
            }
        }

        // Create gift card
        $giftCard = GiftCard::create([
            'name' => $data['name'],
            'occasion_id' => $data['occasion_id'] ?? null,
            'expiration_date' => $data['expiration_date'] ?? null,
            'description' => $data['description'] ?? null,
            'amount' => isset($data['amount']) ? (float)$data['amount'] : null,
            'currency' => $data['currency'] ?? 'USD',
            'creator_id' => $creatorId,
            'code' => strtoupper(Str::random(10)),
            'is_active' => $data['is_active'] ?? true,
            'is_platform_wide' => $data['is_platform_wide'] ?? false,
            'images' => $imagePaths ?: null,
        ]);

        // Attach storefronts without removing existing ones
        if (!empty($data['storefront_id']) && ($data['is_platform_wide'] ?? false) === false) {
            $giftCard->storefronts()->attach((array)$data['storefront_id']);
            Log::info('Attached storefronts: ', (array)$data['storefront_id']);
        }

        return $giftCard;

    } catch (Exception $e) {
        Log::error('Error creating gift card: ' . $e->getMessage());
        throw $e;
        
    }
}


    
    public function updateGiftCard(int $id, array $data): GiftCard
    {
        try {
            $giftCard = GiftCard::findOrFail($id);

            // Validate platform-wide vs storefront logic
            if (($data['is_platform_wide'] ?? false) === false && empty($data['storefront_id'])) {
                throw ValidationException::withMessages([
                    'storefront_id' => ['storefront_id is required when is_platform_wide is false.'],
                ]);
            }

            if (($data['is_platform_wide'] ?? false) === true && !empty($data['storefront_id'])) {
                throw ValidationException::withMessages([
                    'storefront_id' => ['storefront_id should not be provided when is_platform_wide is true.'],
                ]);
            }

            // Handle images (replace or merge)
            $imagePaths = $giftCard->images ?? [];
            if (!empty($data['images']) && is_array($data['images'])) {
                $imagePaths = []; // overwrite with new images
                foreach ($data['images'] as $image) {
                    if ($image instanceof \Illuminate\Http\UploadedFile) {
                        $path = $image->store('giftcards', 'public');
                        $imagePaths[] = Storage::url($path);
                    } else {
                        $imagePaths[] = $image;
                    }
                }
            }

            // Update GiftCard fields
            $giftCard->update([
                'name'            => $data['name'] ?? $giftCard->name,
                'occasion_id'     => $data['occasion_id'] ?? $giftCard->occasion_id,
                'expiration_date' => $data['expiration_date'] ?? $giftCard->expiration_date,
                'description'     => $data['description'] ?? $giftCard->description,
                'amount'          => isset($data['amount']) ? (float) $data['amount'] : $giftCard->amount,
                'currency'        => $data['currency'] ?? $giftCard->currency,
                'is_active'       => $data['is_active'] ?? $giftCard->is_active,
                'is_platform_wide'=> $data['is_platform_wide'] ?? $giftCard->is_platform_wide,
                'images'          => $imagePaths,
            ]);

            // Sync storefronts if not platform-wide
            if (!empty($data['storefront_id']) && is_array($data['storefront_id']) && ($data['is_platform_wide'] ?? false) === false) {
                $giftCard->storefronts()->sync($data['storefront_id']);
            } else {
                $giftCard->storefronts()->detach();
            }

            return $giftCard->fresh();

        } catch (Exception $e) {
            Log::error("Error updating gift card (ID: $id): " . $e->getMessage());
            throw $e;
        }
    }


    /**
     * Get all gift cards created by the specified business_id
     *
     * @throws Exception
     */
    public function getGiftCardsByBusinessId($businessId)
    {
        try {
            // Fetch paginated gift cards
            return GiftCard::query()->whereHas('storefronts', function ($query) use ($businessId) {
                $query->whereHas('business', function ($q) use($businessId) {
                    $q->where('id', $businessId);
                });
            })->paginate(10);
        } catch (Exception $e) {
            // Log the error and re-throw
            Log::error('Error fetching gift cards: ' . $e->getMessage());
            throw $e;
        }
    }

    /**
     * View gift card stats for the business.
     */
    public function getAdminTransactions()
    {
        // Get gift card stats related to this business
        $stats = GiftCard::where('business_id', request()->user['id'])
            ->selectRaw('SUM(amount) as total_value, COUNT(*) as total_cards, SUM(balance) as total_balance')
            ->first();

        return $stats;
    }

    public function viewGiftCardStats(): array
    {
        $total_cards = GiftCard::query()->selectRaw('COUNT(*) as total_cards')->first()->total_cards;
        $total_purchased = GiftCardOrder::query()
            ->selectRaw('COALESCE(SUM(quantity), 0) as total_purchased')
            ->value('total_purchased');
        $gift_users = GiftCardUser::query()->selectRaw('COUNT(*) as total_claimed, COUNT(CASE WHEN is_expired = false THEN 1 ELSE NULL END) as total_active')->first();
        $total_expired = GiftCard::query()->where('is_active', false)->selectRaw('COUNT(*) as total_expired')->first()->total_expired;
        return [
            'total_unique_cards' => $total_cards,
            'total_purchased' => $total_purchased,
            'total_claimed' => $gift_users->total_claimed,
            'total_active' => $gift_users->total_active,
            'total_expired' => $total_expired
        ];
    }

    // public function getAllGiftCards()
    // {
    //     // Fetch all active gift cards
    //     return GiftCard::where('is_active', true)->get();
    // }
    
//   public function getAllGiftCards()
//     {
//         // Fetch all active gift cards, ordered by latest (descending)
//         return GiftCard::where('is_active', true)
//             ->orderBy('created_at', 'asc')
//             ->get();
//     }


    public function getAllGiftCards()
    {
        // Fetch all active gift cards, ordered by creation date, with related occasion
        return GiftCard::where('is_active', true)
            ->with('occassion') 
            ->orderBy('created_at', 'asc')
            ->get();
            
    }


    public function getGiftCardById(int $id)
    {
        $query = GiftCard::query()->where('id', $id);
        if (request()->user['usertype'] === 'user') {
            $query->where('customer_id', request()->user['id']);
        } else {
            $query->with(['storefronts']);
        }
        return $query->first();
    }

    public function getCreatedGiftCards()
    {
        $creatorId = request()->user['id'];

        // Fetch gift cards created by the user
        return GiftCard::where('creator_id', $creatorId)->get();
    }

    public function createLimit(array $data): GiftCardLimit
    {
        return GiftCardLimit::create([
            'max_limit' => $data['max_limit'] ?? null,
            'min_limit' => $data['min_limit'] ?? null,
        ]);
    }

    public function updateLimit(GiftCardLimit $giftCardLimit, array $data): GiftCardLimit
    {
        $giftCardLimit->update([
            'max_limit' => $data['max_limit'] ?? $giftCardLimit->max_limit,
            'min_limit' => $data['min_limit'] ?? $giftCardLimit->min_limit,
        ]);

        return $giftCardLimit;
    }

    public function delete(GiftCardLimit $giftCardLimit): bool
    {
        return $giftCardLimit->delete();
    }

    public function getAllLimit()
    {
        return GiftCardLimit::all();
    }

    public function showAUniqueLimit(int $id): ?GiftCardLimit
    {
        return GiftCardLimit::find($id);
    }
}
