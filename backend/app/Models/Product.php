<?php

namespace App\Models;

use App\Traits\CurrencyTrait;
use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Relations\BelongsTo;
use Illuminate\Database\Eloquent\Relations\BelongsToMany;
use Illuminate\Database\Eloquent\Relations\HasMany;
use Illuminate\Database\Eloquent\Relations\HasManyThrough;
use Illuminate\Database\Eloquent\SoftDeletes;
use Spatie\MediaLibrary\HasMedia;
use Spatie\MediaLibrary\InteractsWithMedia;

class Product extends Model implements HasMedia
{
    use HasFactory;
    use SoftDeletes;
    use InteractsWithMedia;
    use CurrencyTrait;


    protected $table = 'products';


    protected $fillable = [
        'slug',
        'name',
        'description',
        'sku',
        'price',
        'reviewed_price',
        'promo_price',
        'is_on_promo',
        'qty',
        'brand',
        'size',
        'weight',
        'height',
        'width',
        'length',
        'volume',
        'weight_unit',
        'dimension_unit',
        'volume_unit',
        'currency',
        'status',
        'is_global',
        'local_delivery_estimate_from',
        'local_delivery_estimate_to',
        'global_delivery_estimate_from',
        'global_delivery_estimate_to',
        'category_id',
        'sub_category_id',
        'business_id',
        'country'
    ];
    

    public const STATUS = ['pending_review', 'active', 'inactive'];

    public $appends = ['image', 'original_symbol'];
    

    // public $incrementing = false;

    // public $keyType = 'string';

    // public $primaryKey = 'slug';
    
    public function getKey()
{
    return $this->slug; 
}

    
     protected $primaryKey = 'id';
    public $incrementing = true;
    protected $keyType = 'int';
    
    
     public function getRouteKeyName()
    {
        return 'slug';
    }


    protected $casts = ['is_on_promo' => 'boolean', 'is_global' => 'boolean'];

    // public function getKey()
    // {
    //     return $this->slug;
    // }

    // public function getKeyType(): string
    // {
    //     return 'string';
    // }


    public function products(): HasMany
    {
    return $this->hasMany(Product::class, 'delivery_id');
}

    public function registerMediaCollections(): void
    {
        $this->addMediaCollection('images');
    }

    public function business(): BelongsTo
    {
        return $this->belongsTo(User::class, 'business_id', 'id');
        
    }
    
     public function storefronts(): BelongsToMany
    {
        return $this->belongsToMany(
            Storefront::class,
            'product_storefront',
            'product_id',  
            'storefront_id'
        )->withTimestamps();
    }

    public function category(): BelongsTo
    {
        return $this->belongsTo(Category::class, 'category_id', 'id');
    }

    public function subCategory(): BelongsTo
    {
        return $this->belongsTo(SubCategory::class, 'sub_category_id', 'id');
    }

    public function orderItems(): HasMany
    {
        return $this->hasMany(OrderItem::class, 'product_id', 'id');
    }

    public function orders(): HasManyThrough
    {
        return $this->hasManyThrough(Order::class, OrderItem::class, 'product_id', 'id', 'id', 'order_id');
    }

    public function ratings()
    {
        return $this->hasMany(Review::class, 'product_id', 'id');
    }

    public function variations(): HasMany
    {
        return $this->hasMany(ProductVariation::class, 'product_id', 'id');
    }

    public function productTags(): BelongsToMany
    {
        return $this->belongsToMany(ProductTag::class, 'product_product_tag', 'product_id', 'product_tag_id', 'id', 'id');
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

    public function getOriginalSymbolAttribute()
    {
        return self::$currencySymbols[$this->currency] ?? '';
    }
}
