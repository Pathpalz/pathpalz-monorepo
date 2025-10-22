<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Relations\BelongsTo;

class StoreCustomization extends Model
{
    use HasFactory;

    protected $table = 'store_customizations';

    protected $fillable = [
        'store_id',
        'business_id',
        'header_text',
        'header_color',
        'headline_text',
        'headline_text_color',
        'headline_description',
        'headline_background_image',
        'footer_text',
    ];

    public function storefront(): BelongsTo
    {
        return $this->belongsTo(Storefront::class, 'store_id');
    }
}
