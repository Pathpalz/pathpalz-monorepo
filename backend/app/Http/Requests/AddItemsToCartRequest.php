<?php

namespace App\Http\Requests;

use App\Traits\CurrencyTrait;
use Illuminate\Foundation\Http\FormRequest;
use Illuminate\Validation\Rule;

class AddItemsToCartRequest extends FormRequest
{
    use CurrencyTrait;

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
//    public function rules()
//    {
//        return [
//            'product' => 'required|exists:products,slug',
//            'quantity' => 'required|numeric|min:0',
//        ];
//    }

    public function rules()
    {
        return [
            'products' => 'required|array',
            'products.*.product' => 'required|exists:products,slug',
            'products.*.quantity' => 'required|numeric|min:1',
            'products.*.variation' => 'sometimes|nullable|exists:product_variations,slug',
            'session_id' => 'sometimes|nullable|string',
            'currency' => ['sometimes', 'nullable', 'string', Rule::in(self::$currencies)],
            'country' => ['sometimes', 'nullable', 'string', Rule::exists('countries', 'name')],
        ];
    }
}
