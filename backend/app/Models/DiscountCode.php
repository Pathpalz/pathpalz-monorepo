<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;

class DiscountCode extends Model
{
    use HasFactory;

    protected $fillable = [
        'slug',
        'code',
        'amount',
        'percentage',
        'expires_at',
        'created_by',
    ];

    protected $keyType = 'string';
    protected $primaryKey = 'slug';
    public $incrementing = false;

    public function getRouteKeyName(): string
    {
        return "slug";
    }
}
