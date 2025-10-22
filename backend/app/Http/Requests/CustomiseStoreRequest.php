<?php

namespace App\Http\Requests;

use Illuminate\Foundation\Http\FormRequest;

class CustomiseStoreRequest extends FormRequest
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
            'header_text' => 'nullable|string',
            'header_color' => 'nullable|string',
            'headline_text' => 'nullable|string',
            'headline_text_color' => 'nullable|string',
            'headline_description' => 'nullable|string',
            'headline_background_image' => 'nullable|file|mimes:jpeg,png,jpg,gif|max:2048',
            'footer_text' => 'nullable|string',
        ];
    }
}
