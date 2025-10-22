<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Relations\BelongsTo;

class DeliveryTracking extends Model
{
    use HasFactory;

    protected $fillable = [
        'slug',
        'tracking_number',
        'latitude',
        'longitude',
        'current_location',
        'shipping_details_id',
        'order_id',
        'order_item_id',
        'product_id',
        'user_id',
    ];

    public $incrementing = false;
    protected $keyType = 'string';
    protected $primaryKey = 'slug';

    public function getRouteKeyName(): string
    {
        return 'slug';
    }

    public function user(): BelongsTo
    {
        return $this->belongsTo(User::class, 'user_id', 'id');
    }

    public function product(): BelongsTo
    {
        return $this->belongsTo(Product::class, 'product_id', 'id');
    }

    public function order(): BelongsTo
    {
        return $this->belongsTo(Order::class, 'order_id', 'id');
    }

    public function orderItem(): BelongsTo
    {
        return $this->belongsTo(Orderitem::class, 'order_item_id', 'id');
    }

    public function shippingDetail(): BelongsTo
    {
        return $this->belongsTo(ShippingDetail::class, 'shipping_details_id', 'id');
    }
}
