<?php

namespace App\Services\Admin;

use App\Models\AuctionCategory;
use App\Traits\DBQueryTrait;
use App\Traits\GetAuthUserProfileTrait;
use Exception;
use Illuminate\Support\Str;

class AdminAuctionCategoryService
{
    use GetAuthUserProfileTrait;
    use DBQueryTrait;

    /**
     * @throws Exception
     */
    public function create(array $data): AuctionCategory
    {
        return AuctionCategory::create([
            'slug' => Str::uuid(),
            'name' => $data['name'],
            'description' => $data['description'],
            'created_by' => request()->user['id']
        ]);
    }

    /**
     * @throws Exception
     */
    public function update(AuctionCategory $auction_category, array $data): AuctionCategory
    {
        $auction_category->update([
            'name' => $data['name'],
            'description' => $data['description'],
            'created_by' => request()->user['id']
        ]);
        return $auction_category;
    }

    public function findByIdOrUuid($auctionCategoryId)
    {
        return AuctionCategory::query()->where('id', $auctionCategoryId)
            ->orWhere('slug', $auctionCategoryId)->first();
    }

    public function delete(AuctionCategory $auction_category): void
    {
        $auction_category->delete();
    }

    public function getAll(int $perPage = 15): object
    {
        return AuctionCategory::query()->paginate($perPage);
    }
}
