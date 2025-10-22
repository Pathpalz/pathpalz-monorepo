<?php

namespace App\Http\Requests;

use Illuminate\Foundation\Http\FormRequest;
use Illuminate\Validation\Rule;

class PurchaseGiftCardRequest extends FormRequest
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
            'for' => ['required', 'string', 'in:self,others'],
            'quantity' => 'required|numeric|min:1',
            'delivery_channel' => 'required|string|in:email',
            'message' => ['nullable', 'sometimes', 'string', 'max:10000'],
            'delivery_date' => 'sometimes|nullable|date|after_or_equal:today',
            'emails' => [Rule::requiredIf(fn() => $this->for === 'others'), 'array', 'min:1'],
            'emails.*' => [Rule::requiredIf(fn() => $this->for === 'others'), 'email'],
            'name' => [Rule::requiredIf(fn() => $this->for === 'others'), 'string', 'max:255'],
            'action' => ['required', 'string', Rule::in(['add_to_cart', 'buy_now'])],
        ];
    }
}
