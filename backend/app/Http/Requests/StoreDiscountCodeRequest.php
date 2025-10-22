<?php

namespace App\Http\Requests;

use Illuminate\Foundation\Http\FormRequest;
use Illuminate\Validation\Rule;

class StoreDiscountCodeRequest extends FormRequest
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
            'code' => 'required|string|max:12|unique:discount_codes,code',
            'amount' => [Rule::requiredIf(fn() => is_null($this->percentage)), 'sometimes', 'nullable', 'numeric', 'min:0'],
            'percentage' => [Rule::requiredIf(fn() => is_null($this->amount)), 'sometimes', 'required', 'numeric', 'min:0'],
            'expires_at' => 'required|date',
        ];
    }
}
