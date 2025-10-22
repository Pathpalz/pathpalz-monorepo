<?php

namespace App\Http\Requests;

use Illuminate\Foundation\Http\FormRequest;

class ListSubCategoryRequest extends FormRequest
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
            'number_per_page' => '  nullable|integer|min:1',
            'with_category' => 'nullable|boolean',
            'category' => 'nullable|exists:categories,slug',
        ];
    }
}
