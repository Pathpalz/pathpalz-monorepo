<?php

namespace App\Models;

use App\Enums\AuctionStatusEnum;
use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Relations\BelongsTo;
use Illuminate\Database\Eloquent\Relations\HasMany;
use Illuminate\Database\Eloquent\Relations\HasOne;
use Illuminate\Support\Facades\DB;
use Spatie\MediaLibrary\HasMedia;
use Spatie\MediaLibrary\InteractsWithMedia;

class Auction extends Model implements HasMedia
{
    use HasFactory;
    use InteractsWithMedia;

    protected $fillable = [
        'slug',
        'name',
        'condition',
        'description',
        'category_id',
        'storefront_id',
        'number_of_items',
        'brand_name',
        'material',
        'colour',
        'rule',
        'start_price',
        'reserve_price',
        'estimated_value',
        'bid_increment',
        'start_time',
        'end_time',
        'status',
        'product_id',
        'business_id'
    ];

    public function registerMediaCollections(): void
    {
        $this->addMediaCollection('images');
    }

    protected $casts = [
        'status' => AuctionStatusEnum::class,
        'start_time' => 'datetime',
        'end_time' => 'datetime',
    ];

    protected $with = [];

    public $appends = ['images', 'highest_bid'];

    public $incrementing = false;
    public $keyType = 'string';
    public $primaryKey = 'slug';

    public function getKey()
    {
        return $this->slug;
    }

    public function getKeyType(): string
    {
        return 'string';
    }

    public function product(): BelongsTo
    {
        return $this->belongsTo(Product::class, 'product_id', 'id');
    }

    public function bids(): HasMany
    {
        return $this->hasMany(AuctionBid::class, 'auction_id', 'id');
    }

    public function winner(): HasOne
    {
        return $this->hasOne(AuctionBid::class, 'auction_id', 'id')
            ->where('bid_winner', true);
    }

    public function category(): BelongsTo
    {
        return $this->belongsTo(AuctionCategory::class, 'category_id', 'id');
    }

    public function storefront(): BelongsTo
    {
        return $this->belongsTo(Storefront::class, 'storefront_id', 'id');
    }

    public function getHighestBidAttribute()
    {
        return DB::table('auction_bids')
            ->where('auction_id', $this->id)
            ->selectRaw("COALESCE(MAX(current_bid), 0) as max_bid")
            ->first()->max_bid;
    }

    public function getImagesAttribute()
    {
        return $this->getMedia('images')->map(function ($media) {
            return [
                'slug' => $media->id,
                'name' => $media->name,
                'url' => $media->getUrl(),
            ];
        });
    }
}
