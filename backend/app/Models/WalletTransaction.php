<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Relations\BelongsTo;

class WalletTransaction extends Model
{
    use HasFactory;

    protected $fillable = [
        'user_id',
        'wallet_id',
        'transaction_ref',
        'payment_ref',
        'transaction_type',
        'transaction_category',
        'amount_paid',
        'total_payable',
        'settlement_amount',
        'date',
        'status',
        'currency',
        'payment_method',
        'description',
    ];

    public const TRANSACTION_TYPE = [
        'credit',
        'debit',
    ];

    public const TRANSACTION_METHOD = [
        'Account Transfer',
        'Card',
        'Cash',
        'Wallet',
    ];

    public const STATUS = [
        'Pending',
        'Successful',
        'Failed',
        'Reversed',
    ];

    public const TRANSACTION_CATEGORY = [
        'wallet top up',
        'subscription',
        'bills payment',
        'disbursement'
    ];

    public $incrementing = false;

    public $keyType = 'string';

    public $primaryKey = 'slug';

    public function getKey()
    {
        return $this->slug;
    }

    public function getKeyType(): string
    {
        return 'string';
    }

    public function wallet(): BelongsTo
    {
        return $this->belongsTo(Wallet::class, 'wallet_id', 'id');
    }

    public function user(): BelongsTo
    {
        return $this->belongsTo(User::class, 'user_id', 'id');
    }
}
