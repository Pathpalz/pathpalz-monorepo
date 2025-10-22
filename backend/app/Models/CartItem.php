<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Relations\BelongsTo;

class CartItem extends Model
{
    use HasFactory;

    protected $fillable = [
        'cart_id',
        'product_id',
        'gift_card_order_id',
        'quantity',
        'variation_id',
        'price',
        'currency',
        'rate',
        'discounted_amount',

    ];

    public function cart(): BelongsTo
    {
        return $this->belongsTo(Cart::class, 'cart_id', 'id');
    }

    public function product(): BelongsTo
    {
        return $this->belongsTo(Product::class, 'product_id', 'id')
            ->with(['storefronts:id,slug,name']);
    }

    public function variation(): BelongsTo
    {
        return $this->belongsTo(ProductVariation::class, 'variation_id', 'id');
    }

    public function giftCardOrder(): BelongsTo
    {
        return $this->belongsTo(GiftCardOrder::class, 'gift_card_order_id', 'id');
    }
}
