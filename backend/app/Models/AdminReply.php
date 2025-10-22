<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;

class AdminReply extends Model
{
    use HasFactory;

    protected $fillable = [
        'description',
        'feedback_id',
        'admin_id',
        'user_id',
        'images'
    ];

    protected $casts = [
        'images' => 'array', 
    ];

    public function feedback()
    {
        return $this->belongsTo(Feedback::class);
    }
}