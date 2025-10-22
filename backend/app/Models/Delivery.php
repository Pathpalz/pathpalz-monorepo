<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;

class Delivery extends Model
{
    use HasFactory;

    protected $fillable = [
        'storefront_id', 'driver_id', 'status', 'order_item_id',
        'current_latitude', 'current_longitude', 'order_id', 'product_id',
    ];

    protected $casts = [
        'product_ids' => 'array',
    ];

    public function storefront()
    {
        return $this->belongsTo(Storefront::class, 'business_id');
    }

    public function driver()
    {
        return $this->belongsTo(User::class, 'driver_id');
    }

      // Define the relationship with Order
    public function order()
    {
        return $this->belongsTo(Order::class, 'order_id');
    }
}
