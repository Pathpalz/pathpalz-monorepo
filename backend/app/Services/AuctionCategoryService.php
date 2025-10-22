<?php

namespace App\Services;

use App\Models\AuctionCategory;

class AuctionCategoryService
{
    public function findByIdOrUuid($auctionCategoryId)
    {
        return AuctionCategory::query()->where('id', $auctionCategoryId)
            ->orWhere('slug', $auctionCategoryId)->first();
    }

    public function getAll(int $perPage = 15): object
    {
        return AuctionCategory::query()->paginate($perPage);
    }
}
