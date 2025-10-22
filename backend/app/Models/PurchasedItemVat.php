<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Relations\BelongsTo;
use Illuminate\Database\Eloquent\SoftDeletes;

class PurchasedItemVat extends Model
{
    use HasFactory;
    use SoftDeletes;

    protected $table = "purchased_item_vats";

    protected $fillable = [
        'order_id',
        'amount',
        'currency',
    ];

    public function order(): BelongsTo
    {
        return $this->belongsTo(Order::class);
    }
}
