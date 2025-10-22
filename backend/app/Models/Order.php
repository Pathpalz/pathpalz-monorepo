<?php

namespace App\Models;

use App\Enums\OrderStatusEnum;
use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Relations\BelongsTo;
use Illuminate\Database\Eloquent\Relations\HasMany;
use Illuminate\Database\Eloquent\Relations\MorphMany;

class Order extends Model
{
    use HasFactory;

    protected $fillable = [
        'slug',
        'user_id',
        'order_number',
        'init_sub_total',
        'total_price',
        'currency',
        'shipping_option_id',
        'shipping_address_id',
        'status',
        'delivery_date',
        'cart_id',
        'sub_total',
        'shipping_cost',
        'gift_card_amount',
        'discount_amount',
        'vat_amount',
        'gift_card_id',
    ];

    // public $incrementing = false;
    // protected $keyType = 'string';
    // protected $primaryKey = 'slug';
    
    
    protected $primaryKey = 'id';
    protected $keyType = 'int';
    public $incrementing = true;

    public function getRouteKeyName(): string
    {
        return 'slug';
    }

    protected $casts = [
        'status' => OrderStatusEnum::class,
    ];
    
    
     public function appendStatusLog(string $status): void
    {
        $logs = $this->status_update_date ?? []; 
        if (!is_array($logs)) {
            $logs = json_decode($logs, true) ?? [];
        }
    
        $logs[] = [
            'status' => $status,
            'updated_at' => now()->toDateTimeString(),
        ];
    
        $this->status_update_date = $logs;
        $this->save();
    }

    public function items(): HasMany
    {
        return $this->hasMany(OrderItem::class, 'order_id', 'id');
    }

    public function cart(): BelongsTo
    {
        return $this->belongsTo(Cart::class);
    }

    public function shippingOption(): BelongsTo
    {
        return $this->belongsTo(ShippingOption::class, 'shipping_option_id', 'id');
    }

    public function shippingAddress(): BelongsTo
    {
        return $this->belongsTo(ShippingAddress::class, 'shipping_address_id', 'id');
    }

    public function shippingDetails(): HasMany
    {
        return $this->hasMany(ShippingDetail::class, 'id', 'order_id');
    }

    public function user(): BelongsTo
    {
        return $this->belongsTo(User::class, 'user_id', 'id');
    }

    public function payments(): MorphMany
    {
        return $this->morphMany(PaymentTransaction::class, 'payable', 'payable_type', 'payable_id', 'id');
    }

    public function buyerIdentities(): HasMany
    {
        return $this->hasMany(OrderBuyerIdentity::class, 'order_id', 'id');
    }
}