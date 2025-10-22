<?php

namespace App\Http\Requests;

use Illuminate\Foundation\Http\FormRequest;
use Illuminate\Validation\Rule;

class UserListReviewRequest extends FormRequest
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
            'customer' => ['sometimes', 'nullable', 'boolean', Rule::requiredIf(function () {
                return $this->input('product') === null;
            })],
            'product' => ['sometimes', 'nullable', Rule::exists('products', 'slug'), Rule::requiredIf(function () {
                return $this->input('customer') === null;
            })],
            'per_page' => 'sometimes|nullable|integer|min:1'
        ];
    }
}
