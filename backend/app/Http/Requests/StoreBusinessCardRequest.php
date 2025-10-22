<?php

namespace App\Http\Requests;

use Illuminate\Foundation\Http\FormRequest;

class StoreBusinessCardRequest extends FormRequest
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
        'store_id_id' => 'nullable|string|max:50',
        'business_card_logo' => 'nullable|file|mimes:jpeg,png,jpg',
        'image' => 'nullable|file|mimes:jpeg,png,jpg',
        'store_name_color' => 'nullable|string|max:50',
        'store_website' => 'nullable|string|max:255',
        'store_website_color' => 'nullable|string|max:50',
        'store_address' => 'nullable|string|max:255',
        'store_address_color' => 'nullable|string|max:50',
        'card_background_color' => 'nullable|string|max:50',
        'store_link' => 'nullable|string|max:50',
        'slug' => 'nullable|string|max:50',
        ];
    }
}
