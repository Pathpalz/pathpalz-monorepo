<?php

namespace App\Http\Requests;

use App\Enums\OrderStatusEnum;
use Illuminate\Foundation\Http\FormRequest;
use Illuminate\Validation\Rule;

class ListOrderRequest extends FormRequest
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
    // public function rules()
    // {
    //     return [
    //         'per_page' => 'nullable|integer|min:1',
    //         'status' => ['nullable', Rule::in(array_map(fn ($case) => $case->value, OrderStatusEnum::cases()))],
    //         'search' => 'nullable|string',
    //     ];
    // }
    public function rules()
{
    return [
        'per_page' => 'nullable|integer|min:1',
        'status' => [
            'nullable',
            Rule::in(array_map(function ($case) {
                return $case->value;
            }, OrderStatusEnum::cases()))
        ],
        'search' => 'nullable|string',
    ];
}

}
