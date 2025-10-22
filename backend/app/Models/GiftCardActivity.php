<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Relations\BelongsTo;

class GiftCardActivity extends Model
{
    use HasFactory;

    protected $fillable = [
        'slug',
        'gift_card_user_id',
        'user_id',
        'description',
        'type',
        'amount',
        'balance',
    ];

    public const TYPE = [
        'credit',
        'debit',
    ];

    public function giftCardUser(): BelongsTo
    {
        return $this->belongsTo(GiftCardUser::class);
    }

    public function user(): BelongsTo
    {
        return $this->belongsTo(User::class);
    }
}
