<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\SoftDeletes;

class BizCardPaymentChecker extends Model
{
    use HasFactory;
    use SoftDeletes;

    protected $table = "biz_card_payment_checker";

    protected $fillable = ['business_id', 'storefront_id', 'has_used_free_trial', 'unused_paid_slot'];

    protected $casts = ['has_used_free_trial' => 'boolean'];
}
