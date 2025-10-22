<?php

namespace App\Models;

use App\Enums\OrderReturnStatusEnum;
use Illuminate\Database\Eloquent\Concerns\HasUuids;
use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Relations\BelongsTo;
use Illuminate\Database\Eloquent\Relations\HasOne;
use Spatie\MediaLibrary\HasMedia;
use Spatie\MediaLibrary\InteractsWithMedia;
use Spatie\MediaLibrary\MediaCollections\Models\Media;

class OrderReturn extends Model implements HasMedia
{
    use HasFactory;
    use HasUuids;
    use InteractsWithMedia;

    protected $fillable = [
        'slug',
        'order_id',
        'order_item_id',
        'reason',
        'comment',
        'status',
        'user_id',
        'item_amount',
        'shipping_detail_id',
        'driver_id',
    ];

    public $appends = ['image', 'video', 'delivery_image'];

    protected $keyType = 'string';
    public $incrementing = false;
    protected $primaryKey = 'slug';

    protected $casts = ['status' => OrderReturnStatusEnum::class];

    public function getRouteKey(): string
    {
        return 'slug';
    }

    public function registerMediaCollections(): void
    {
        $this->addMediaCollection('images')
            ->acceptsMimeTypes(['image/jpeg', 'image/png', 'image/gif', 'image/webp']);
        $this->addMediaCollection('delivery_images')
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

    public function order(): BelongsTo
    {
        return $this->belongsTo(Order::class, 'order_id', 'id');
    }

    public function orderItem(): BelongsTo
    {
        return $this->belongsTo(OrderItem::class);
    }

    public function user(): BelongsTo
    {
        return $this->belongsTo(User::class);
    }

    public function driver(): BelongsTo
    {
        return $this->belongsTo(User::class, 'driver_id', 'id');
    }

    public function shippingDetail(): HasOne
    {
        return $this->hasOne(ShippingDetail::class, 'id', 'shipping_detail_id');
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

    public function getDeliveryImageAttribute()
    {
        return $this->getMedia('delivery_images')->map(function ($media) {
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

    public const REASONS = [
        "Different from what was ordered",
        "Parts are missing",
        "Damaged",
        "Something else"
    ];
}
