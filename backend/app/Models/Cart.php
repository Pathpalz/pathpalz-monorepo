<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Relations\BelongsTo;
use Illuminate\Database\Eloquent\Relations\HasMany;

class Cart extends Model
{
    use HasFactory;
    

   protected $fillable = [
    'slug',
    'user_id',
    'session_id',
    'status',
    'discount_code_id',
    'total_price',
    'vat',
    'total_local_estimated_delivery_time',
    'total_foreign_estimated_delivery_time',
    'total_estimated_delivery_time',
];


    // protected $primaryKey = 'slug';

    // protected $keyType = 'string';

    // public $incrementing = false;
    
    
    protected $primaryKey = 'id';
    protected $keyType = 'int';
    public $incrementing = true;

    public function getRouteKeyName(): string
    {
        return 'slug';
    }
    

    protected $casts = [
        'status' => 'boolean',
    ];
    // public function items(): HasMany
    // {
    //     return $this->hasMany(CartItem::class, 'cart_id', 'id');
    // }
    
    public function items(): HasMany
{
    return $this->hasMany(CartItem::class, 'cart_id', 'id');
}


    public function discountCode(): BelongsTo
    {
        return $this->belongsTo(DiscountCode::class);
    }
}
