<?php

namespace App\Http\Requests;

use App\Traits\CurrencyTrait;
use Illuminate\Foundation\Http\FormRequest;
use Illuminate\Validation\Rule;


class ListProductRequest extends FormRequest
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
            'tag' => 'nullable|string',
            'category' => 'nullable|exists:categories,slug',
            'sub_category' => 'nullable|exists:sub_categories,slug',
            'min_price' => 'nullable|numeric|min:0',
            'max_price' => 'nullable|numeric|min:0',
            'search' => 'nullable|string',
            'sort_by' => 'nullable|string|in:price,rating,brand,name',
            'order' => 'nullable|string|in:asc,desc',
            'currency' => ['sometimes', 'nullable', 'string', Rule::in(self::$currencies)],
            'state' => ['sometimes', 'nullable', 'string', Rule::exists('states', 'name')],
            'city' => ['sometimes', 'nullable', 'string', Rule::exists('cities', 'name')],
            'country' => ['sometimes', 'nullable', 'string', Rule::exists('countries', 'name')],
            'is_global' => ['sometimes', 'nullable', 'boolean'],
        ];
    }
}
