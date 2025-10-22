<?php

namespace App\Http\Requests;

use Illuminate\Foundation\Http\FormRequest;

class UpdateUserKYCRequest extends FormRequest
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
        'identity_card' => 'file|image|mimes:jpeg,png,jpg,gif|max:2048',
        'identity_card_no' => 'string|max:50|nullable',
        'nationality' => 'string|max:50|nullable',
        'marital_status' => 'in:single,married,divorced,widowed|nullable',
        'business_registration_number' => 'string|max:50|nullable',
        'business_registration_certificate' => 'file|image|mimes:jpeg,png,jpg,gif|max:2048',
        'utility_bill' => 'file|image|mimes:jpeg,png,jpg,gif|max:2048',
        'proof_of_address' => 'file|image|mimes:jpeg,png,jpg,gif|max:2048',
    ];
}

}
