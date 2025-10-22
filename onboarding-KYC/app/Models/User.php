<?php

namespace App\Models;

// use Illuminate\Contracts\Auth\MustVerifyEmail;
use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Foundation\Auth\User as Authenticatable;
use Illuminate\Notifications\Notifiable;
use Laravel\Sanctum\HasApiTokens;
use Tymon\JWTAuth\Contracts\JWTSubject;

class User extends Authenticatable implements JWTSubject
{
    use HasApiTokens, HasFactory, Notifiable;

    /**
     * The attributes that are mass assignable.
     *
     * @var array<int, string>
     */
     
     public function getUsertypeAttribute($value)
        {
            return explode(',', $value);
        }
        
        public function setUsertypeAttribute($value)
        {
            $this->attributes['usertype'] = is_array($value) ? implode(',', $value) : $value;
        }

     
     
    protected $fillable = [
        'email',
        'service',
        'password',
        'first_name',
        'last_name',
        'postcode',
        'street',
        'dob',
        'city',
        'NI',
        'bvn',
        'state',
        'country',
        'profile_image',
        'phone_number',
        'email_verified_at',
        'house_number',
        'usertype',
        'gender',
        'refresh_token',
        'refresh_token_expires_at',
        'otp',
        'otp_expires_at', 
        'longitude',
        'latitude',
        'device_token'
    ];

    /**
     * The attributes that should be hidden for serialization.
     *
     * @var array<int, string>
     */
    protected $hidden = [
        'password',
        'remember_token',
        'refresh_token',
        'otp',
        'otp_expires_at', 
    ];

    public function kyc()

{
    return $this->hasOne(Kyc::class, 'user_id');
}

    /**
     * The attributes that should be cast.
     *
     * @var array<string, string>
     */
    protected $casts = [
        'email_verified_at' => 'datetime',
    ];

    public function getJWTIdentifier()
    {
        return $this->getKey();
    }

    public function getJWTCustomClaims()
    {
        return [];
    }
}
