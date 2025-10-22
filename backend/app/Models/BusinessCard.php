<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Relations\MorphMany;

class BusinessCard extends Model
{
    use HasFactory;

    protected $fillable = [
        'slug',
        'business_card_logo',
        'store_name',
        'store_name_color',
        'store_website',
        'store_website_color',
        'store_address',
        'store_address_color',
        'card_background_color',
        'image',
        'business_id',
        'store_id_id',
        'store_link',
    ];

    public function storefront()
    {
        return $this->belongsTo(Storefront::class, 'store_id_id');
    }
}
