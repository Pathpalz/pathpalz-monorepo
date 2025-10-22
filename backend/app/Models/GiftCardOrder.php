<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Relations\BelongsTo;
use Illuminate\Database\Eloquent\Relations\HasOne;

class GiftCardOrder extends Model
{
    use HasFactory;

    protected $fillable = [
        'slug',
        'for',
        'quantity',
        'delivery_channel',
        'total_price',
        'currency',
        'message',
        'status',
        'delivery_date',
        'delivery_emails',
        'name',
        'buy_now',
        'user_id',
        'gift_card_id',
    ];

    protected $casts = [
        'delivery_emails' => 'array',
    ];

    public $incrementing = false;
    protected $keyType = 'string';
    protected $primaryKey = 'slug';

    public function getRouteKeyName(): string
    {
        return 'slug';
    }

    public const GIFT_CARD_ORDER_STATUS = ['pending', 'processing', 'confirmed', 'delivered', 'cancelled'];

    public function cartItem(): HasOne
    {
        return $this->hasOne(CartItem::class, 'id', 'gift_card_order_id');
    }

    public function user(): BelongsTo
    {
        return $this->belongsTo(User::class, 'user_id', 'id');
    }

    public function giftCard(): BelongsTo
    {
        return $this->belongsTo(GiftCard::class, 'gift_card_id', 'id');
    }

    public function ratings()
    {
        return $this->hasMany(Review::class, 'gift_card_order_id', 'id');
    }
}
