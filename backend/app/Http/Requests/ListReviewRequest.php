<?php

namespace App\Http\Requests;

use Illuminate\Foundation\Http\FormRequest;

class ListReviewRequest extends FormRequest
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
            'customer' => 'sometimes|nullable',
            'product' => 'sometimes|nullable|exists:products,slug',
            'variation' => 'sometimes|nullable|exists:product_variations,id',
            'gift_card' => 'sometimes|nullable|exists:gift_cards,id',
            'per_page' => 'sometimes|nullable|integer|min:1'
        ];
    }
}
