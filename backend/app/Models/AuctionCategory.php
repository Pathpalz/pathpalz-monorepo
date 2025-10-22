<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\SoftDeletes;

class AuctionCategory extends Model
{
    use HasFactory;
    use SoftDeletes;

    protected $fillable = [
        'slug',
        'name',
        'description',
        'created_by',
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
}
