<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Concerns\HasUuids;
use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Relations\BelongsTo;

class Transfer extends Model
{
    use HasFactory;
    use HasUuids;

    protected $fillable = [
        'slug',
        'initiated_by_user_id',
        'recipient_name',
        'account_number',
        'bank_code',
        'bank_name',
        'amount',
        'currency',
        'gateway_transfer_id',
        'status',
        'notes',
        'payment_gateway_option_id',
        'gateway_response',
    ];

    public $incrementing = false;
    protected $keyType = 'string';
    protected $primaryKey = 'slug';

    public const STATUS = [
        'pending',
        'successful',
        'failed',
        'reversed',
    ];

    protected $casts = [
        'amount' => 'decimal:2',
        'gateway_response' => 'array',
    ];

    public function getRouteKey(): string
    {
        return 'slug';
    }

    public function initiatedBy(): BelongsTo
    {
        return $this->belongsTo(User::class, 'initiated_by_user_id');
    }

    public function paymentGatewayOption(): BelongsTo
    {
        return $this->belongsTo(PaymentGatewayOption::class, 'payment_gateway_option_id');
    }
}
