<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Relations\BelongsTo;
use Illuminate\Database\Eloquent\Relations\BelongsToMany;
use Illuminate\Database\Eloquent\Relations\HasMany;

class AuctionBid extends Model
{
    use HasFactory;

    protected $fillable = [
        'slug',
        'current_bid',
        'maximum_bid_amount',
        'bid_increment_amount',
        'status',
        'auto_bid',
        'bid_winner',
        'auction_id',
        'user_id'
    ];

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

    protected $casts = ['auto_bid' => 'boolean'];

    public function auction(): BelongsTo
    {
        return $this->belongsTo(Auction::class, 'auction_id', 'id');
    }

    public function histories(): HasMany
    {
        return $this->hasMany(AuctionBidHistory::class, 'auction_bid_id', 'id');
    }
}
