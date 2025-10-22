<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Relations\BelongsTo;

class GiftCardUser extends Model
{
    use HasFactory;

    protected $fillable = [
        'slug',
        'amount',
        'balance',
        'currency',
        'email',
        'code',
        'is_expired',
        'user_id',
        'gift_card_id',
    ];

    protected $casts = [
        'is_expired' => 'boolean',
    ];

    protected $primaryKey = 'slug';

    protected $keyType = 'string';

    public $incrementing = false;

    public function getRouteKeyName(): string
    {
        return 'slug';
    }

    public function scopeActive($query)
    {
        return $query->where('is_expired', false);
    }

    public function scopeExpired($query)
    {
        return $query->where('is_expired', true);
    }

    public function user(): BelongsTo
    {
        return $this->belongsTo(User::class, 'user_id');
    }

    public function giftCard(): BelongsTo
    {
        return $this->belongsTo(GiftCard::class, 'gift_card_id');
    }
}
