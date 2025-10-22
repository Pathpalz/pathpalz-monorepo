<?php

namespace App\Http\Requests;

use App\Enums\OrderStatusEnum;
use Illuminate\Foundation\Http\FormRequest;
use Illuminate\Validation\Rule;

class GuestUpdateOrderRequest extends FormRequest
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
            'shipping_option' => 'required|exists:shipping_options,slug',
            'cart' => ['required', 'exists:carts,slug'],

            'shipping_details' => 'sometimes|nullable|array',
            'shipping_details.address_line1' => 'required|string',
            'shipping_details.address_line2' => 'nullable|string',
            'shipping_details.city' => 'required|string',
            'shipping_details.state' => 'required|string',
            'shipping_details.postal_code' => 'required|string',
            'shipping_details.country' => 'required|string',
            'shipping_details.landmark' => 'nullable|string',
            'shipping_details.additional_info' => 'nullable|string',

            'user_details' => 'required|array',
            'user_details.first_name' => 'nullable|string',
            'user_details.last_name' => 'nullable|string',
            'user_details.email' => 'required|email',
            'user_details.phone_number' => 'nullable|string',
        ];
    }
}
