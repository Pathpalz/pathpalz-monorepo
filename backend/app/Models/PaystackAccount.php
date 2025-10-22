<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Relations\BelongsTo;

class PaystackAccount extends Model
{
    use HasFactory;

    protected $table = 'paystack_accounts';

    protected $fillable = [
        'business_id',
        'account_number',
        'account_name',
        'bank_code',
        'settlement_bank',
        'sub_account_code',
        'sub_account_id',
        'currency',
    ];

    public function business(): BelongsTo
    {
        return $this->belongsTo(User::class, 'business_id');
    }
}
