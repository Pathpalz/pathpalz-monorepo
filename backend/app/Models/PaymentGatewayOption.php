<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Relations\BelongsTo;
use Spatie\MediaLibrary\HasMedia;
use Spatie\MediaLibrary\InteractsWithMedia;

class PaymentGatewayOption extends Model implements HasMedia
{
    use HasFactory;
    use InteractsWithMedia;

    protected $table = 'payment_gateway_options';

    protected $fillable = [
        'slug',
        'name',
        'created_by',
    ];

    protected $with = [];

    public $appends = ['image'];

    public function getRouteKeyName(): string
    {
        return 'slug';
    }

    public function registerMediaCollections(): void
    {
        $this->addMediaCollection('image');
    }

    public function user(): BelongsTo
    {
        return $this->belongsTo(User::class, 'created_by');
    }

    public function getImageAttribute()
    {
        $media = $this->getFirstMedia('image');
        if ($media) {
            return [
                'slug' => $media->id,
                'name' => $media->name,
                'url' => $media->getUrl(),
            ];
        }
    }
}
