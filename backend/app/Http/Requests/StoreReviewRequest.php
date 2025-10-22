<?php

namespace App\Http\Requests;

use Illuminate\Foundation\Http\FormRequest;

class StoreReviewRequest extends FormRequest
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
            'product' => 'sometimes|nullable|exists:products,slug',
            'variation' => 'sometimes|nullable|exists:product_variations,slug',
            'gift_card_order' => 'sometimes|nullable|exists:gift_card_orders,slug',
            'title' => 'sometimes|nullable|string|max:255',
            'message' => 'sometimes|nullable|string',
            'show_profile' => 'required|boolean',
            'rating' => 'required|numeric|decimal:0,1|min:0.5|max:5',
            'images' => ['sometimes', 'nullable', 'array'],
            'images.*' => ['required', 'image', 'mimes:jpeg,png,jpg,gif,webp', 'max:5120'],
            'videos' => ['sometimes', 'nullable', 'array'],
            'videos.*' => ['required', 'file', 'mimes:mp4,webm,ogg,quicktime', 'max:20480'],
        ];
    }
}
