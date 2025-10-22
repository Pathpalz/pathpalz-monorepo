<?php

namespace App\Services;

use App\Enums\AuctionConditionEnum;
use App\Enums\AuctionStatusEnum;
use App\Http\Requests\ListAuctionRequest;
use App\Models\Auction;
use App\Models\AuctionBid;
use Exception;
use Illuminate\Support\Facades\DB;

class AuctionService
{
    public function findByIdOrUuid($auctionId)
    {
        return Auction::query()->where('id', $auctionId)
            ->orWhere('slug', $auctionId)
            ->with(['product:id,name,description', 'product.category:id,name', 'product.category.subCategory:id,name',
                'category:id,name', 'storefront:id,slug,name'])
            ->first();
    }

    public function getAll(ListAuctionRequest $request): object
    {
        $perPage = $request->query('per_page', 15);
        $minPrice = $request->query('min_price');
        $maxPrice = $request->query('max_price');
        $search = $request->query('search');
        $category = $request->query('category');
        $brand = $request->query('brand');
        $closingDate = $request->query('closing_date');
        $status = AuctionStatusEnum::tryFrom($request->query('status'));
        $condition = AuctionConditionEnum::tryFrom($request->query('condition'));

        $query = Auction::query();

        if ($minPrice && $maxPrice) {
            $query->whereBetween('start_price', [$minPrice, $maxPrice])
                ->orWhereBetween('reserve_price', [$minPrice, $maxPrice]);
        }

        if ($category) {
            $query->whereHas('category', function ($query) use ($category) {
                $query->where('slug', $category);
            });
        }

        if ($condition) {
            $query->where('condition', $condition);
        }

        if ($closingDate) {
            $query->whereDate('end_time', '=', $closingDate);
        }

        if ($brand) {
            $query->where('brand_name', $brand);
        }

        if ($status) {
            $query->where('status', $status);
        }

        if ($search) {
            $query->where('name', 'like', '%' . $search . '%');
        }
        return $query->with(['product:id,name,description', 'product.category:id,name',
                'product.category.subCategory:id,name', 'category:id,name', 'storefront:id,slug,name']
        )->paginate($perPage);
    }

    /**
     * @throws Exception
     */
    public function getFilters(): array
    {
        $brands = DB::table('auctions')
            ->whereNotNull('brand_name')
            ->select('brand_name')
            ->distinct()
            ->pluck('brand_name');
        return ['brands' => $brands];
    }

    /**
     * @throws Exception
     */
    public function getBuyerAuctions(ListAuctionRequest $request): object
    {
        $perPage = $request->query('per_page', 15);
        $minPrice = $request->query('min_price');
        $maxPrice = $request->query('max_price');
        $search = $request->query('search');
        $category = $request->query('category');
        $status = $request->query('status');
        $closingDate = $request->query('closing_date');
        $condition = AuctionConditionEnum::tryFrom($request->query('condition'));

        $query = AuctionBid::query();

        if ($minPrice && $maxPrice) {
            $query->whereHas('auction', function ($query) use ($minPrice, $maxPrice) {
                $query->whereBetween('start_price', [$minPrice, $maxPrice])
                    ->orWhereBetween('reserve_price', [$minPrice, $maxPrice]);
            });
        }

        if ($category) {
            $query->whereHas('auction', function ($query) use ($category) {
                $query->whereHas('category', function ($query) use ($category) {
                    $query->where('slug', $category);
                });
            });
        }

        if ($condition) {
            $query->whereHas('auction', function ($query) use ($condition) {
                $query->where('auctions.condition', $condition);
            });
        }

        if ($closingDate) {
            $query->whereHas('auction', function ($query) use ($closingDate) {
                $query->whereDate('end_time', '=', $closingDate);
            });
        }

        if ($status) {
            $query->whereHas('auction', function ($query) use ($status) {
                $query->where('status', $status);
            });
        }

        if ($search) {
            $query->whereHas('auction', function ($query) use ($search) {
                $query->where('name', 'like', '%' . $search . '%');
            });
        }

        return $query->where('user_id', request()->user['id'])
            ->select('auction_id', 'slug', 'current_bid')
            ->with(['auction', 'auction.product:id,name,description', 'auction.product.category:id,name',
                    'auction.product.category.subCategory:id,name', 'auction.category:id,name', 'auction.storefront:id,slug,name']
            )->paginate($perPage);
    }

    public function getBuyerSingleAuction($auctionBidId)
    {
        return AuctionBid::query()->where('id', $auctionBidId)
            ->orWhere('slug', $auctionBidId)
            ->where('user_id', request()->user['id'])
            ->with([
            'auction', 'auction.product:id,name,description', 'auction.product.category:id,name', 'auction.storefront:id,slug,name',
            'auction.product.category.subCategory:id,name', 'auction.category:id,name', 'histories'
        ])->first();
    }
}
