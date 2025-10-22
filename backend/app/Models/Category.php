<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Relations\HasMany;
use Illuminate\Database\Eloquent\SoftDeletes;

class Category extends Model
{
    use HasFactory;
    use SoftDeletes;

    protected $fillable = ['slug', 'name', 'description'];

    protected $keyType = 'string';

    protected $primaryKey = 'slug';

    public $incrementing = false;

    public function getRouteKeyName(): string
    {
        return 'slug';
    }

    public function subCategories(): HasMany
    {
        return $this->hasMany(SubCategory::class, 'category_id', 'id');
    }
}
