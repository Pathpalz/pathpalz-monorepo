<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;

class AuditTrail extends Model
{
    use HasFactory;

    protected $fillable = [
        'user_id', 
        'action', 
        'model', 
        'model_id', 
        'details', 
        'ip_address', 
        'browser', 
        'device', 
        'latitude',  
        'longitude'  
    ];
    
}
