<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Relations\BelongsTo;
use Illuminate\Database\Eloquent\SoftDeletes;

class City extends Model
{
    use SoftDeletes;
    use HasFactory;

    public $table = 'cities';

    protected $dates = [
        'created_at',
        'updated_at',
        'deleted_at',
    ];

    protected $fillable = [
        'name',
        'url',
        'longitude',
        'latitude',
        'state_code',
        'country_code',
        'created_at',
        'updated_at',
        'deleted_at'
    ];
    public function countryCode(): BelongsTo
    {
        return $this->belongsTo(Country::class, 'country_code', 'code')->select('code')->value('code');
    }

    public function state(): BelongsTo
    {
        return $this->belongsTo(State::class, 'state_code', 'code')
            ->where('country_code', '=', $this->countryCode());
    }

    public function country(): BelongsTo
    {
        return $this->belongsTo(Country::class, 'country_code', 'code');
    }
}
