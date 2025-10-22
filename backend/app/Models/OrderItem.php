<?php

namespace App\Models;

use App\Enums\OrderStatusEnum;
use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Relations\BelongsTo;
use Illuminate\Database\Eloquent\Relations\HasOne;

class OrderItem extends Model
{
    use HasFactory;
    

    protected $table = 'order_items';

    protected $fillable = [
        'order_id',
        'product_id',
        'variation_id',
        'gift_card_order_id',
        'quantity',
        'price',
        'currency',
        'rate',
        'status',
        'completed_date',
        'discounted_amount',
    ];

    protected $casts = [
        'status' => OrderStatusEnum::class,
        'completed_date' => 'datetime',
    ];

    public function order(): BelongsTo
    {
        return $this->belongsTo(Order::class, 'order_id', 'id');
    }

    public function product(): BelongsTo
    {
        return $this->belongsTo(Product::class, 'product_id', 'id');
    }

    public function variation(): BelongsTo
    {
        return $this->belongsTo(ProductVariation::class, 'variation_id', 'id');
    }

    public function giftCardOrder(): BelongsTo
    {
        return $this->belongsTo(GiftCardOrder::class, 'gift_card_order_id', 'id');
    }

    public function shippingDetail(): BelongsTo
    {
        return $this->belongsTo(ShippingDetail::class, 'id', 'order_item_id');
    }

    public function orderReturn(): HasOne
    {
        return $this->hasOne(OrderReturn::class, 'order_item_id', 'id');
    }
}