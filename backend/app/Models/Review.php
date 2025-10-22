<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Relations\BelongsTo;
use Illuminate\Database\Eloquent\SoftDeletes;
use Spatie\MediaLibrary\HasMedia;
use Spatie\MediaLibrary\InteractsWithMedia;
use Spatie\MediaLibrary\MediaCollections\Models\Media;

class Review extends Model implements HasMedia
{
    use HasFactory;
    use SoftDeletes;
    use InteractsWithMedia;

    protected $fillable = [
        'slug',
        'title',
        'message',
        'rating',
        'user_id',
        'show_profile',
        'status',
        'product_id',
        'variation_id',
        'gift_card_order_id',
    ];

    public $appends = ['image', 'video'];

    public $casts = [
        'status' => 'boolean',
        'show_profile' => 'boolean',
    ];

    public $keyType = 'string';
    public $incrementing = false;
    public $primaryKey = 'slug';

    public function getRouteKeyName(): string
    {
        return "slug";
    }

    public function registerMediaCollections(): void
    {
        $this->addMediaCollection('images')
            ->acceptsMimeTypes(['image/jpeg', 'image/png', 'image/gif', 'image/webp']);
        $this->addMediaCollection('videos')
            ->acceptsMimeTypes(['video/mp4', 'video/webm', 'video/ogg', 'video/quicktime']);
    }

    public function registerMediaConversions(?Media $media = null): void
    {
        $this->addMediaConversion('thumb')
            ->width(120)
            ->height(120)
            ->sharpen(10)
            ->optimize();
    }

    public function product(): BelongsTo
    {
        return $this->belongsTo(Product::class, 'product_id', 'id');
    }

    public function variation(): BelongsTo
    {
        return $this->belongsTo(ProductVariation::class, 'variation_id', 'id');
    }

    public function giftCardOrder(): BelongsTo
    {
        return $this->belongsTo(GiftCardOrder::class, 'gift_card_order_id', 'id');
    }

    public function user(): BelongsTo
    {
        return $this->belongsTo(User::class, 'user_id', 'id');
    }

    public function getImageAttribute()
    {
        return $this->getMedia('images')->map(function ($media) {
            return [
                'slug' => $media->id,
                'name' => $media->name,
                'url' => $media->getUrl(),
            ];
        });
    }

    public function getVideoAttribute()
    {
        return $this->getMedia('videos')->map(function ($media) {
            return [
                'slug' => $media->id,
                'name' => $media->name,
                'url' => $media->getUrl(),
            ];
        });
    }
}
