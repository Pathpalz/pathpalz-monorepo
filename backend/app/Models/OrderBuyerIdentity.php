<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Relations\BelongsTo;
use Illuminate\Database\Eloquent\SoftDeletes;
use Spatie\MediaLibrary\InteractsWithMedia;
use Spatie\MediaLibrary\HasMedia;

class OrderBuyerIdentity extends Model implements HasMedia
{
    use HasFactory;
    use SoftDeletes;
    use InteractsWithMedia;

    protected $table = 'order_buyer_identities';

    protected $fillable = [
        'name',
        'phone',
        'identity_type',
        'email',
        'order_id',
    ];

    public $appends = ['identities'];

    public function registerMediaCollections(): void
    {
        $this->addMediaCollection('buyer_identification')
            ->acceptsMimeTypes(['image/jpeg', 'image/png', 'image/webp']);
    }

    public function order(): BelongsTo
    {
        return $this->belongsTo(Order::class);
    }

    public function getIdentitiesAttribute()
    {
        return $this->getMedia('buyer_identification')->map(function ($media) {
            return [
                'slug' => $media->id,
                'name' => $media->name,
                'url' => $media->getUrl(),
            ];
        });
    }
}
