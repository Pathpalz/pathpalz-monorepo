<?php

namespace App\Http\Requests;

use App\Traits\CurrencyTrait;
use Illuminate\Foundation\Http\FormRequest;
use Illuminate\Validation\Rule;

class ListPaymentGatewayOptionRequest extends FormRequest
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
    public function rules()
    {
        return [
            'per_page' => 'nullable|integer|min:1',
            'currency' => ['sometimes', 'nullable', 'string', Rule::in(self::$currencies)],
            'country' => ['sometimes', 'nullable', 'string', Rule::exists('countries', 'name')],
        ];
    }
}
