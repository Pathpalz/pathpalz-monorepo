<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Relations\BelongsTo;
use Illuminate\Database\Eloquent\Relations\HasMany;
use Illuminate\Database\Eloquent\Relations\MorphTo;
use Illuminate\Database\Eloquent\SoftDeletes;

class PaymentTransaction extends Model
{
    use HasFactory;
    use SoftDeletes;

    protected $fillable = [
        'slug',
        'transaction_ref',
        'payment_ref',
        'amount_paid',
        'refunded_amount',
        'total_payable',
        'date',
        'status',
        'platform',
        'currency',
        'payment_method',
        'description',
        'signature',
        'payment_gateway_option_id',
        'payable_id',
        'payable_type',
        'user_id'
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


    // public function paymentGatewayOption(): BelongsTo
    // {
    //     return $this->belongsTo(PaymentGatewayOption::class);
    // }

    public function payable(): MorphTo
    {
        return $this->morphTo('payable', 'payable_type', 'payable_id', 'id');
    }

    public function user(): BelongsTo
    {
        return $this->belongsTo(User::class);
    }

    public function refunds(): HasMany
    {
        return $this->hasMany(Refund::class);
    }
    
    
    public function paymentGatewayOption()
    {
        return $this->belongsTo(PaymentGatewayOption::class, 'payment_gateway_option_id');
    }

}
