<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Relations\BelongsTo;

class Wallet extends Model
{
    use HasFactory;

    protected $fillable = [
        'slug',
        'name',
        'reference',
        'user_id',
        'balance',
        'account_number'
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

    public function user(): BelongsTo
    {
        return $this->belongsTo(User::class);
    }
}
