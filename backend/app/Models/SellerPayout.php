<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Relations\BelongsTo;
use Illuminate\Database\Eloquent\SoftDeletes;

class SellerPayout extends Model
{
    use HasFactory;
    use SoftDeletes;

    protected $fillable = [
        'slug',
        'transaction_ref',
        'payment_ref',
        'amount_paid',
        'total_payable',
        'date',
        'status',
        'platform',
        'currency',
        'payment_method',
        'description',
        'signature',
        'payment_gateway_option_id',
        'buyer_id',
        'order_id',
        'order_item_id',
        'paid_by',
    ];

    public const STATUS = [
        'pending',
        'processing',
        'successful',
        'failed',
        'reversed',
    ];

    public const PLATFORM = [
        'web',
        'mobile',
    ];

    public const PAYMENT_METHOD = [
        'card',
        'account_transfer',
        'wallet',
        'bank',
    ];

    protected $casts = [
        'date' => 'datetime:Y-m-d H:i:s',
    ];

    public function paymentGatewayOption(): BelongsTo
    {
        return $this->belongsTo(PaymentGatewayOption::class);
    }

    public function order(): BelongsTo
    {
        return $this->belongsTo(Order::class);
    }

    public function orderItems(): BelongsTo
    {
        return $this->belongsTo(OrderItem::class);
    }

    public function buyer(): BelongsTo
    {
        return $this->belongsTo(User::class);
    }
}
