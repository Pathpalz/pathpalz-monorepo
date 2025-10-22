<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Relations\BelongsTo;
use Spatie\MediaLibrary\InteractsWithMedia;
use Spatie\MediaLibrary\HasMedia;

class ProductVariation extends Model implements HasMedia
{
    use HasFactory, InteractsWithMedia;

    protected $fillable = ['slug', 'product_id', 'color', 'size', 'price', 'qty'];

    protected $with = [];

    public $appends = ['image'];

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

    public function registerMediaCollections(): void
    {
        $this->addMediaCollection('variations');
    }

    public function product(): BelongsTo
    {
        return $this->belongsTo(Product::class);
    }

    public function getImageAttribute()
    {
        return $this->getMedia('variations')->map(function ($media) {
            return [
                'slug' => $media->id,
                'name' => $media->name,
                'url' => $media->getUrl(),
            ];
        });
    }
}
