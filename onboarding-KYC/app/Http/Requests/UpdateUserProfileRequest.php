<?php

namespace App\Http\Requests;

use Illuminate\Foundation\Http\FormRequest;

class UpdateUserProfileRequest extends FormRequest
{
    /**
     * Determine if the user is authorized to make this request.
     *
     * @return bool
     */
    public function authorize()
    {
        return true;
    }

    /**
     * Get the validation rules that apply to the request.
     *
     * @return array<string, mixed>
     */


 public function rules()
    {
        return [

            'first_name'    => 'string|max:255|nullable',
            'last_name'     => 'string|max:255|nullable',
            'gender'        => 'in:male,female,other|nullable',
            'postcode'      => 'string|max:10|nullable',
            'street'        => 'string|max:255|nullable',
            'dob'           => 'nullable|date|before:today',
            'city'          => 'string|max:100|nullable',
            'bvn'           => 'digits:11|nullable',
            'state'         => 'string|max:100|nullable',
            'country'       => 'string|max:100|nullable',
            'profile_image' => 'nullable|image|mimes:jpeg,png,jpg,gif|max:2048',
            'phone_number'  => 'string|max:15|nullable',
            'email_verified_at' => 'date|nullable',
            'house_number'  => 'string|max:10|nullable',
            'latitude'      => 'nullable|numeric|between:-90,90',
            'longitude'     => 'nullable|numeric|between:-180,180',
            'device_token'  => 'nullable|string|max:255',
        ];
    }

}
