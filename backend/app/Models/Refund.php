<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Concerns\HasUuids;
use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Relations\BelongsTo;

class Refund extends Model
{
    use HasFactory;
    use HasUuids;

    protected $fillable = [
        'slug',
        'payment_transaction_id',
        'refund_ref',
        'amount',
        'status',
        'reason',
        'initiated_by_user_id',
        'gateway_response',
    ];

    protected $casts = [
        'gateway_response' => 'array',
        'amount' => 'decimal:2',
    ];

    public const STATUS = [
        'pending',
        'successful',
        'failed',
        'cancelled',
    ];

    public $incrementing = false;
    protected $keyType = 'string';
    protected $primaryKey = 'slug';

    public function getRouteKey(): string
    {
        return 'slug';
    }

    public function paymentTransaction(): BelongsTo
    {
        return $this->belongsTo(PaymentTransaction::class);
    }

    public function initiatedBy(): BelongsTo
    {
        return $this->belongsTo(User::class, 'initiated_by_user_id');
    }
}
