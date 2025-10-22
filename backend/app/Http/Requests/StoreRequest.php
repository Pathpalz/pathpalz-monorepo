<?php

namespace App\Http\Requests;

use Illuminate\Foundation\Http\FormRequest;

class StoreRequest extends FormRequest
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
        //'name' => 'required|string|max:255',
       // 'owner_name' => 'string|max:255',
        'store_name' => 'required|string|max:255',
        'store_description' => 'string|max:255',
        'store_email' => 'required|email|max:255',
        'store_address' => 'required|string|max:255',
        'store_phone_number' => 'required|string|max:20',
        'product_ids' => 'sometimes|nullable|array',
        'product_ids.*' => 'required|exists:products,id',
        'latitude' => 'required|string|max:255',
        'longitude' => 'required|string|max:255',
        'city' => 'required|string|max:255',
        'state' => 'required|string|max:255',
        'country' => 'required|string|max:255',
    ];
}
  
}
