<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\SoftDeletes;

class Bank extends Model
{
    use SoftDeletes;

    protected $fillable = [
        'user_id',
        'account_number',
        'account_name',
        'referenceId',
        'bankName',
        'bankCode',
        'currency',
        'type',
    ];

    // Optional: Define relation to User
    public function user()
    {
        return $this->belongsTo(User::class);
    }
}
