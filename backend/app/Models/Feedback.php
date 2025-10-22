<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Relations\BelongsTo;


class Feedback extends Model
{
    use HasFactory;
    
     protected $fillable = ['description', 'severity', 'rating', 'status', 'images', 'user_id'];

    protected $casts = [
        'images' => 'array', 
    ];

    
    
  public function user(): BelongsTo
    {
        return $this->belongsTo(User::class, 'user_id');
    }

    public function userReplies()
    {
        return $this->hasMany(UserReply::class);
    }

    public function adminReplies()
    {
        return $this->hasMany(AdminReply::class);
    }
}
