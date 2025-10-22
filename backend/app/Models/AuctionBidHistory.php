<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Relations\BelongsTo;

class AuctionBidHistory extends Model
{
    use HasFactory;

    protected $table = 'auction_bid_histories';

    protected $fillable = ['amount', 'auction_bid_id'];

    public function auctionBid(): BelongsTo
    {
        return $this->belongsTo(AuctionBid::class, 'auction_bid_id', 'id');
    }
}
