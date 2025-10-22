<?php

namespace App\Http\Requests;

use Illuminate\Foundation\Http\FormRequest;
use Illuminate\Validation\Rule;

class UpdateStorefrontRequest extends FormRequest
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
            'name' => ['required', Rule::unique('storefronts', 'name')->ignore($this->storefrontId, 'slug'), 'max:255', 'string'],
            'owner_name' => 'string|max:255',
            'store_name' => ['required', Rule::unique('storefronts', 'store_name')->ignore($this->storefrontId, 'slug'), 'max:255', 'string'],
            'store_description' => 'string|max:255',
            'product_ids' => 'sometimes|nullable|array',
            'product_ids.*' => 'sometimes|exists:products,id',
            'latitude' => 'sometimes|string|max:255',
            'longitude' => 'sometimes|string|max:255',
            'city' => 'required|string|max:255',
            'state' => 'required|string|max:255',
            'country' => 'required|string|max:255',
        ];
    }
}
