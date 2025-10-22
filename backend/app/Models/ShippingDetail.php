<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Relations\BelongsTo;

class ShippingDetail extends Model
{
    use HasFactory;

    protected $fillable = [
        'slug',
        'tracking_number',
        'order_id',
        'order_item_id',
        'order_return_id',
        'address_line1',
        'address_line2',
        'city',
        'state',
        'postal_code',
        'country',
        'shipping_cost',
        'shipping_cost_currency',
        'estimated_delivery_time',
        'delivery_date',
        'shipped_at',
        'landmark',
        'additional_info',
        'latitude',
        'longitude',
        'driver_plate_number',
        'driver_name',
        'driver_phone',
    ];

    public $incrementing = false;
    protected $keyType = 'string';
    protected $primaryKey = 'slug';

    public function getRouteKeyName(): string
    {
        return 'slug';
    }

    public function order(): BelongsTo
    {
        return $this->belongsTo(Order::class);
    }

    public function orderReturn(): BelongsTo
    {
        return $this->belongsTo(OrderReturn::class);
    }

    public function item(): BelongsTo
    {
        return $this->belongsTo(OrderItem::class);
    }
}
