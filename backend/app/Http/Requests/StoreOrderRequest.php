<?php

namespace App\Http\Requests;

use App\Enums\OrderStatusEnum;
use Illuminate\Foundation\Http\FormRequest;
use Illuminate\Validation\Rule;

class StoreOrderRequest extends FormRequest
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
//     public function rules()
//     {
//         return [
//             'status' => ['nullable', Rule::in(array_map(fn ($case) => $case->value, OrderStatusEnum::cases()))],
//             'shipping_option' => 'sometimes|nullable|exists:shipping_options,slug',
//             'shipping_address' => 'required|exists:shipping_addresses,slug',
// //            'cart' => [Rule::requiredIf(fn() => is_null($this->cart_items)), 'exists:carts,slug'],
//             'cart' => ['required', 'exists:carts,slug'],
//             'cart_items' => [ Rule::requiredIf(fn() => is_null($this->cart)),'array', 'min:1'],
//             'cart_items.*.product' => 'required|exists:products,slug',
//             'cart_items.*.quantity' => 'required|numeric|min:1',
//         ];
//     }


public function rules()
{
    return [
        'status' => [
            'nullable',
            Rule::in(array_map(function ($case) {
                return $case->value;
            }, OrderStatusEnum::cases()))
        ],
        'shipping_option' => 'sometimes|nullable|exists:shipping_options,slug',
        'shipping_address' => 'required|exists:shipping_addresses,slug',

        // Ensure correct syntax for Rule::requiredIf
        'cart' => ['required', 'exists:carts,slug'],
        'cart_items' => [
            Rule::requiredIf(function () {
                return is_null($this->cart);
            }),
            'array',
            'min:1'
        ],
        'cart_items.*.product' => 'required|exists:products,slug',
        'cart_items.*.quantity' => 'required|numeric|min:1',
    ];
}

    //     public function rules()
    // {
    //     return [
    //         'status' => [
    //             'nullable',
    //             Rule::in(array_column(OrderStatusEnum::cases(), 'value')),
    //         ],
    
    //         'shipping_option' => 'sometimes|nullable|exists:shipping_options,slug',
    //         'shipping_address' => 'required|exists:shipping_addresses,slug',
    
    //         // Cart must exist
    //         'cart' => ['required', 'exists:carts,slug'],
    
    //         // Items user actually wants to buy
    //         'items' => ['required', 'array', 'min:1'],
    //         'items.*.product_id' => 'required|exists:products,id',
    //         'items.*.quantity'   => 'required|numeric|min:1',
    //     ];
    // }



}
