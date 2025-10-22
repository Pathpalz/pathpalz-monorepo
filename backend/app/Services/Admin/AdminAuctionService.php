<?php

namespace App\Services\Admin;

use App\Enums\AuctionConditionEnum;
use App\Enums\AuctionStatusEnum;
use App\Http\Requests\AdminListAuctionRequest;
use App\Http\Requests\AdminStoreAuctionRequest;
use App\Http\Requests\AdminUpdateAuctionRequest;
use App\Http\Requests\AuctionStatisticsRequest;
use App\Http\Requests\ListAuctionRequest;
use App\Http\Requests\UpdateAuctionRequest;
use App\Models\Auction;
use App\Models\AuctionBid;
use App\Models\User;
use App\Services\AuctionCategoryService;
use App\Services\ProductService;
use App\Services\StorefrontService;
use App\Traits\DBQueryTrait;
use App\Traits\GetAuthUserProfileTrait;
use Exception;
use Illuminate\Support\Facades\DB;
use Illuminate\Support\Str;
use Spatie\MediaLibrary\MediaCollections\Exceptions\FileDoesNotExist;
use Spatie\MediaLibrary\MediaCollections\Exceptions\FileIsTooBig;

class AdminAuctionService
{
    use GetAuthUserProfileTrait;
    use DBQueryTrait;

    /**
     * @throws Exception
     */
    public function create(AdminStoreAuctionRequest $request): Auction
    {
        $businessUser = User::query()->where('id', $request->input('business'))->first();
        if (!$businessUser) {
            throw new Exception('Selected Business not found');
        }

        $auctionData = [];
        if ($request->has('product') && $request->input('product') != null) {
            $productService = new ProductService();
            $product = $productService->findByIdOrUuid($request->input('product'));

            if (!$product) {
                throw new Exception('Selected Product not found');
            }

            $auctionData['product_id'] = $product->id;
        }
        $categoryService = new AuctionCategoryService();
        $category = $categoryService->findByIdOrUuid($request->input('category'));
        if (!$category) {
            throw new Exception('Selected Category not found');
        }

        if ($request->has('storefront') && $request->input('storefront') != null) {
            $storeFrontService = new StorefrontService();
            $storeFront = $storeFrontService->findByIdOrUuid($request->input('storefront'));
            if (!$storeFront) {
                throw new Exception('Selected Storefront not found');
            }
            $auctionData['storefront_id'] = $storeFront->id;
        }

        $auctionData['slug'] = Str::uuid();
        $auctionData['name'] = $request->input('name');
        $auctionData['category_id'] = $category->id;
        $auctionData['description'] = $request->input('description');
        $auctionData['condition'] = AuctionConditionEnum::tryFrom($request->input('condition'));
        $auctionData['number_of_items'] = $request->input('number_of_items');
        $auctionData['brand_name'] = $request->input('brand');
        $auctionData['material'] = $request->input('material');
        $auctionData['colour'] = $request->input('colour');
        $auctionData['rule'] = $request->input('rule');
        $auctionData['estimated_value'] = $request->input('estimated_value');
        $auctionData['start_price'] = $request->input('start_price') ?? 0;
        $auctionData['reserve_price'] = $request->input('reserve_price');
        $auctionData['bid_increment'] = $request->input('bid_increment') ?? 0;
        $auctionData['start_time'] = $request->input('start_time') ?? null;
        $auctionData['end_time'] = $request->input('end_time') ?? null;
        $auctionData['business_id'] = $businessUser->id;
        $auction = Auction::create($auctionData);

        if (!empty($request->file('images'))) {
            foreach ($request->file('images') as $image) {
                $auction->addMedia($image)->toMediaCollection('images');
            }
        }
        $auction->refresh();
        return $auction;
    }

    /**
     * @throws FileDoesNotExist
     * @throws FileIsTooBig
     * @throws Exception
     */
    public function update(Auction $auction, AdminUpdateAuctionRequest $request): Auction
    {
        if ($auction->status === AuctionStatusEnum::Completed->value) {
            throw new Exception('Auction has been completed and closed');
        }
        if ($auction->status === AuctionStatusEnum::Cancelled->value &&
            ($request->input('status') !== AuctionStatusEnum::Pending->value || $request->input('status') !== AuctionStatusEnum::Draft->value)
        ) {
            throw new Exception('Auction has been cancelled, you are unable to change auction information');
        }

        $auctionData = [];
        if ($request->has('category') && $request->input('category') != null) {
            $categoryService = new AuctionCategoryService();
            $category = $categoryService->findByIdOrUuid($request->input('category'));
            if (!$category) {
                throw new Exception('Selected Category not found');
            }
            $auctionData['category_id'] = $category->id;
        }

        if ($request->has('storefront') && $request->input('storefront') != null) {
            $storeFrontService = new StorefrontService();
            $storeFront = $storeFrontService->findByIdOrUuid($request->input('storefront'));
            if (!$storeFront) {
                throw new Exception('Selected Storefront not found');
            }
            $auctionData['storefront_id'] = $storeFront->id;
        } else {
            $auctionData['storefront_id'] = $auction->storefront_id;
        }

        $auctionData['name'] = $request->input('name');
        $auctionData['description'] = $request->input('description') ?? $auction->description;
        $auctionData['condition'] = AuctionConditionEnum::tryFrom($request->input('condition'));
        $auctionData['number_of_items'] = $request->input('number_of_items');
        $auctionData['brand_name'] = $request->input('brand') ?? $auction->brand_name;
        $auctionData['material'] = $request->input('material') ?? $auction->material;
        $auctionData['colour'] = $request->input('colour') ?? $auction->colour;
        $auctionData['rule'] = $request->input('rule') ?? $auction->rule;
        $auctionData['estimated_value'] = $request->input('estimated_value') ?? $auction->estimated_value;
        $auctionData['start_price'] = $request->input('start_price') ?? $auction->start_price;
        $auctionData['reserve_price'] = $request->input('reserve_price') ?? $auction->reserve_price;
        $auctionData['bid_increment'] = $request->input('bid_increment') ?? $auction->bid_increment;
        $auctionData['start_time'] = $request->input('start_time') ?? $auction->start_time;
        $auctionData['end_time'] = $request->input('end_time') ?? $auction->end_time;
        $auctionData['status'] = AuctionStatusEnum::tryFrom($request->input('status')) ?? $auction->status;

        $auction->update($auctionData);

        if ($request->hasFile('images')) {
            foreach ($request->file('images') as $image) {
                $auction->addMedia($image)->toMediaCollection('images');
            }
        }

        return $auction;
    }

    /**
     * @throws Exception
     */
    public function findByIdOrUuid($auctionId, $businessId)
    {
        $business = User::query()->where('id', $businessId)
            ->where('usertype', '=', 'business')
            ->first();
        if (!$business) {
            throw new Exception('Selected Business not found');
        }

        return Auction::query()->where('id', $auctionId)
            ->orWhere('slug', $auctionId)
            ->where('business_id', $business->id)
            ->with(['product:id,name,description', 'product.category:id,name', 'product.category.subCategory:id,name',
                    'category:id,name', 'storefront:id,slug,name']
            )->first();
    }

    /**
     * @throws Exception
     */
    public function delete(Auction $auction): void
    {
        if ($auction->status === AuctionStatusEnum::Completed->value) {
            throw new Exception('Auction has been completed and cannot be deleted');
        }
        if ($auction->status === AuctionStatusEnum::Active->value) {
            throw new Exception('Auction is active and cannot be deleted');
        }
        $auction->delete();
    }

    public function addImage(Auction $auction, array $data): bool
    {
        try {
            foreach ($data['images'] as $image) {
                $auction->addMedia($image)->toMediaCollection('images');
            }
        } catch (\Exception $e) {
            return false;
        }
        return true;
    }

    public function removeImage(Auction $auction, array $data): bool
    {
        $mediaItem = $auction->getMedia('images')->where('id', $data['id'])->first();
        if ($mediaItem) {
            $mediaItem->delete();
            return true;
        } else {
            return false;
        }
    }

    public function getAll(AdminListAuctionRequest $request): object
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
        $business = $request->input('business');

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

        if ($business) {
            $query->where('business_id', $business);
        }

        if ($search) {
            $query->where('name', 'like', '%' . $search . '%');
        }
        $this->dbQuery($query, true);
        return $query->with(['product:id,name,description', 'product.category:id,name',
                'product.category.subCategory:id,name', 'category:id,name', 'storefront:id,slug,name']
        )->paginate($perPage);
    }

    public function getStatistics(AuctionStatisticsRequest $request): object
    {
        $auction = $request->query('auction');

        $query = Auction::query();
        if ($auction) {
            $query->where('id', $auction)->orWhere('slug', $auction);
        }
        $ids = $query->select('id')->pluck('id');

        return DB::table('auction_bids')
            ->whereIn('auction_id', $ids)
            ->selectRaw("COUNT(*) as bids")
            ->selectRaw("COALESCE(MAX(current_bid), 0) as highest_bid")
            ->first();
    }

    /**
     * @throws Exception
     */
    public function getFilters(): array
    {
        $query = DB::table('auctions')->whereNotNull('brand_name');
        $this->dbQuery($query, true);
        $brands = $query->select('brand_name')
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
        $this->dbQuery($query);
        return $query->select('auction_id', 'slug', 'current_bid')
            ->with(['auction', 'auction.product:id,name,description', 'auction.product.category:id,name',
                    'auction.product.category.subCategory:id,name', 'auction.category:id,name', 'auction.storefront:id,slug,name']
            )->paginate($perPage);
    }

    public function getBuyerSingleAuction($auctionBidId)
    {
        $query = AuctionBid::query()->where('id', $auctionBidId)
            ->orWhere('slug', $auctionBidId);
        $this->dbQuery($query);
        return $query->with([
            'auction', 'auction.product:id,name,description', 'auction.product.category:id,name', 'auction.storefront:id,slug,name',
            'auction.product.category.subCategory:id,name', 'auction.category:id,name', 'histories'
        ])->first();
    }
}
