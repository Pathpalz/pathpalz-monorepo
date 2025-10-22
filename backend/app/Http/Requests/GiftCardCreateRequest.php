<?php

namespace App\Http\Requests;

use Illuminate\Foundation\Http\FormRequest;
use Illuminate\Validation\Rule;
use App\Traits\CurrencyTrait;


class GiftCardCreateRequest extends FormRequest
{
    public function authorize(): bool
    {
        return true;
    }


    // protected function prepareForValidation(): void
    // {
    //     $this->merge([
    //         'is_platform_wide' => filter_var($this->is_platform_wide, FILTER_VALIDATE_BOOLEAN, FILTER_NULL_ON_FAILURE),
    //         'is_active' => filter_var($this->is_active, FILTER_VALIDATE_BOOLEAN, FILTER_NULL_ON_FAILURE),
    //         'amount' => is_numeric($this->amount) ? (float) $this->amount : $this->amount,
    //     ]);
    // }
    protected function prepareForValidation(): void
{
    $this->merge([
        'is_platform_wide' => filter_var($this->is_platform_wide, FILTER_VALIDATE_BOOLEAN, FILTER_NULL_ON_FAILURE),
        'is_active' => filter_var($this->is_active, FILTER_VALIDATE_BOOLEAN, FILTER_NULL_ON_FAILURE),
        'amount' => $this->has('amount') && is_numeric($this->amount) 
                    ? (float) $this->amount 
                    : null,
        'storefront_id' => $this->has('storefront_id') && !is_array($this->storefront_id)
            ? [$this->storefront_id]
            : $this->storefront_id,
    ]);
}


    public function rules(): array
    {
        return [
            'expiration_date' => 'nullable|date',
            'occasion_id' => 'required|max:255|exists:occasions,id',
            'name' => 'required|string|max:255',
            'description' => 'nullable|string',
            'amount' => 'required|numeric|min:1',
          //  'currency' => ['nullable', 'sometimes', Rule::in(self::$currencies)],
          'currency' => ['nullable', 'sometimes', Rule::in(CurrencyTrait::$currencies)],

            // Conditional storefront_id validation
            'storefront_id' => [
                Rule::requiredIf(fn () => !$this->is_platform_wide),
                'nullable',
                'array'
            ],
            'storefront_id.*' => 'exists:storefronts,id',

            'is_platform_wide' => 'required|boolean',
            'is_active' => 'required|boolean',

            // Image uploads (files via FormData)
            'images' => 'nullable|array',
            'images.*' => 'file|image|max:2048', // max size 2MB per image
        ];
    }
}
