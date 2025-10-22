<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Relations\BelongsTo;

class ProductSetting extends Model
{
    use HasFactory;

    protected $table = 'product_settings';

    protected $fillable = [
        'local_delivery_estimate_from',
        'local_delivery_estimate_to',
        'global_delivery_estimate_from',
        'global_delivery_estimate_to',
        'last_updated_by'
    ];

    public function updatedBy(): BelongsTo
    {
        return $this->belongsTo(User::class, 'last_updated_by');
    }
}
