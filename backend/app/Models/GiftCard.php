<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Relations\BelongsTo;
use Illuminate\Database\Eloquent\Relations\BelongsToMany;
use Illuminate\Database\Eloquent\Relations\HasMany;

class GiftCard extends Model
{
    use HasFactory;

    protected $fillable = [
        'creator_id',
        'amount',
        'currency',
        'code',
        'is_active',
        'is_platform_wide',
        'expiration_date',
        'name',
        'description',
        'occasion_id',
        'images'
    ];
    
    

    protected $casts = [
        'is_active' => 'boolean',
        'is_platform_wide' => 'boolean',
        'images' => 'array', 
        'amount' => 'float',
    ];
    
    

    public function scopeActive($query)
    {
        return $query->where('is_active', true);
    }

    public function scopeInActive($query)
    {
        return $query->where('is_active', false);
    }

     /**
     * Get the occassion that owns the gift card.
     */
    public function occassion(): BelongsTo
    {
        return $this->belongsTo(Occasion::class, 'occasion_id');
    }


    /**
     * Get the storefront where the gift card is valid.
     */
    // public function storefronts(): BelongsToMany
    // {
    //     return $this->belongsToMany(Storefront::class, 'gift_card_storefront', 'gift_card_id', 'storefront_id');
    // }
    
    public function storefronts(): BelongsToMany
        {
            return $this->belongsToMany(Storefront::class, 'gift_card_storefront', 'gift_card_id', 'storefront_id')
                        ->withPivot('gift_card_id', 'storefront_id');
        }
        
        

    // public function storefront(): BelongsTo
    // {
    //     return $this->belongsTo(Storefront::class, 'storefront_id');
    // }

    /**
     * Get all transactions for the gift card.
     */
    public function transactions(): HasMany
    {
        return $this->hasMany(Transaction::class);
    }

    public function customer(): BelongsTo
    {
        return $this->belongsTo(User::class, 'customer_id');
    }

    public function created_by(): BelongsTo
    {
        return $this->belongsTo(User::class, 'creator_id');
    }

    public function giftCardUsers(): HasMany
    {
        return $this->hasMany(GiftCardUser::class);
    }
}
