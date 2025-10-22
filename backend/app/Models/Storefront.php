<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Relations\BelongsTo;
use Illuminate\Database\Eloquent\Relations\MorphMany;
use Illuminate\Database\Eloquent\Relations\BelongsToMany;
use Illuminate\Support\Str;

class Storefront extends Model
{
    use HasFactory;


    protected $fillable = ['name', 'store_description', 'owner_name', 'store_image', 'slug', 'business_id',
        'store_name', 'store_link', 'store_email', 'store_address', 'store_phone_number', 'latitude', 'longitude', 'city', 'state', 'country'];

    protected static function boot()
    {
        parent::boot();

        static::creating(function ($model) {
            $model->slug = (string) Str::uuid();
        });
    }
    
    protected $primaryKey = 'id';
    public $incrementing = true;
    protected $keyType = 'int';

    
     public function products(): BelongsToMany
    {
        return $this->belongsToMany(
            Product::class,
            'product_storefront',
            'storefront_id',
            'product_id'
        )->withTimestamps();
    }

    public function drivers()
    {
        return $this->belongsToMany(User::class, 'storefront_driver', 'storefront_id', 'driver_id');
    }

    public function payments(): MorphMany
    {
        return $this->morphMany(PaymentTransaction::class, 'payable', 'payable_type', 'payable_id', 'id');
    }

    public function business(): BelongsTo
    {
        return $this->belongsTo(User::class, 'business_id', 'id');
    }
    
        public function giftCards()
    {
        return $this->belongsToMany(GiftCard::class, 'gift_card_storefront', 'storefront_id', 'gift_card_id');
    }



}
