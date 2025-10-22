<?php

namespace App\Http\Requests;

use App\Enums\OrderStatusEnum;
use Illuminate\Foundation\Http\FormRequest;
use Illuminate\Validation\Rule;

class GuestStoreOrderRequest extends FormRequest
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
            'session_id' => 'sometimes|nullable|string',
            'status' => ['nullable', Rule::in(array_map(fn ($case) => $case->value, OrderStatusEnum::cases()))],
            'shipping_option' => 'sometimes|nullable|exists:shipping_options,slug',
//            'cart' => [Rule::requiredIf(fn() => is_null($this->cart_items)), 'exists:carts,slug'],
            'cart' => ['required', 'exists:carts,slug'],
            'cart_items' => [ Rule::requiredIf(fn() => is_null($this->cart)),'array', 'min:1'],
            'cart_items.*.product' => 'required|exists:products,slug',
            'cart_items.*.quantity' => 'required|numeric|min:1',

            'shipping_address' => 'required|array',
            'shipping_address.address_line1' => 'required|string',
            'shipping_address.address_line2' => 'nullable|string',
            'shipping_address.city' => 'required|string',
            'shipping_address.state' => 'required|string',
            'shipping_address.country' => 'required|string',
            'shipping_address.postal_code' => 'required|string',
            'shipping_address.landmark' => 'nullable|string',
            'shipping_address.additional_info' => 'nullable|string',

            'user_details' => 'required|array',
            'user_details.first_name' => 'required|string',
            'user_details.last_name' => 'required|string',
            'user_details.email' => 'required|email',
            'user_details.phone_number' => 'required|string',
        ];
    }
}
