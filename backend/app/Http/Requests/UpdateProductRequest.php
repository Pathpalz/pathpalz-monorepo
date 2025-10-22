<?php

namespace App\Http\Requests;

use App\Models\Product;
use App\Traits\CurrencyTrait;
use Illuminate\Foundation\Http\FormRequest;
use Illuminate\Validation\Rule;

class UpdateProductRequest extends FormRequest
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
            'name' => ['required', 'string', 'max:255', Rule::unique('products', 'name')
                ->ignore($this->product, 'slug')
                ->where(function ($query) {
                    $query->where('business_id', request()->user['id']);
                }),
            ],
            'description' => 'sometimes|nullable|string',
            'country' => 'sometimes|nullable|string',
            'sku' => 'sometimes|nullable|string|unique:products,sku',
            'price' => 'required|numeric|min:1',
            'stock_quantity' => 'required|integer|min:0',
            'status' => ['sometimes', 'nullable', 'boolean', Rule::in(Product::STATUS)],
            'brand' => 'sometimes|nullable|string|max:255',
            'size' => 'sometimes|nullable|string|max:255',
            'category' => 'required|exists:categories,slug',
            'weight' => 'sometimes|nullable|numeric|min:0',
            'height' => 'sometimes|nullable|numeric|min:0',
            'width' => 'sometimes|nullable|numeric|min:0',
            'length' => 'sometimes|nullable|numeric|min:0',
            'volume' => 'sometimes|nullable|numeric|min:0',
            'weight_unit' => 'sometimes|nullable|string',
            'currency' => ['nullable', 'sometimes', 'string', Rule::in(self::$currencies)],
            'dimension_unit' => 'sometimes|nullable|string',
            'volume_unit' => 'sometimes|nullable|string',
            'sub_category' => 'required|exists:sub_categories,slug',
            'images' => ['sometimes', 'nullable', 'array'],
            'images.*' => ['required', 'image', 'max:2048'],
            'variations' => 'sometimes|array',
            'variations.*.slug' => 'nullable|exists:product_variations,slug',
            'variations.*.color' => 'nullable|string',
            'variations.*.stock_quantity' => 'required|integer|min:0',
            'variations.*.size' => 'sometimes|nullable|string',
            'variations.*.price' => 'sometimes|nullable|numeric|min:1',
            'variations.*.images.*' => 'nullable|image|max:2048',
            'is_global' => 'sometimes|nullable|boolean',
            'local_delivery_estimate' => ['sometimes', 'nullable', Rule::requiredIf(fn () => !request()->has('is_global') || request()->is_global === false), 'numeric', 'min:0'],
            'global_delivery_estimate' => ['sometimes', 'nullable', Rule::requiredIf(fn () => request()->has('is_global') && request()->is_global === true), 'numeric', 'min:0']
        ];
    }
}
