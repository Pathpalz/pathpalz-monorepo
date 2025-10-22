<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;

class Kyc extends Model
{
    use HasFactory;
    
   protected $fillable = [
    'user_id',
    'identity_card',
    'identity_card_no',
    'nationality',
    'marital_status',
    'business_registration_number',
    'business_registration_certificate',
    'utility_bill',
    'proof_of_address',
    'isVerify',
    'status',
    'status_decription',
    'vehicle_registration_number',
    'make_of_car',
    'year_model',
    'type_of_car',
    'right_to_work_type',
    'driving_license',
    'right_to_work_file',
    'image_of_car_bike',
    'other_means_of_id',
    'national_insurance_number',
];

    
    

    public function user()
{
    return $this->belongsTo(User::class);
}

}