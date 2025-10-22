<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;

class Transaction extends Model
{
    use HasFactory;

    protected $fillable = [
     'gift_card_id', 'transaction_type', 'amount', 'creator_id', 'redeem_amount', 'store_id', 'customer_id'
    ];

    /**
     * Get the user who made the transaction.
     */
    public function user()
    {
        return $this->belongsTo(User::class);
    }

    /**
     * Get the storefront associated with the transaction.
     */
    public function storefront()
    {
        return $this->belongsTo(storefront::class);
    }

    /**
     * Get the gift card associated with the transaction.
     */
    public function giftCard()
    {
        return $this->belongsTo(GiftCard::class);
    }
}   
