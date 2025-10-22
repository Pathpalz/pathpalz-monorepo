<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;

class Vat extends Model
{
    use HasFactory;

    protected $table = 'vats';

    protected $fillable = [
        'slug',
        'country',
        'currency',
        'percentage',
        'amount',
        'expires_at',
    ];

    public function getRouteKey(): string
    {
        return 'slug';
    }
}
