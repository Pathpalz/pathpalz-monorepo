<?php

namespace App\Http\Requests;

use App\Enums\AuctionConditionEnum;
use App\Enums\AuctionStatusEnum;
use Illuminate\Foundation\Http\FormRequest;
use Illuminate\Validation\Rule;
use Illuminate\Validation\Rules\Enum;

class AdminStoreAuctionRequest extends FormRequest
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
            'name' => 'required|string|max:255',
            'category' => 'required|exists:auction_categories,slug',
            'condition' => ['required', 'string', new Enum(AuctionConditionEnum::class)],
            'number_of_items' => 'required|decimal:0,2|min:1',
            'brand' => 'sometimes|nullable|string|max:255',
            'description' => 'required|string',
            'product' => ['sometimes', 'nullable', Rule::exists('products', 'slug')],
            'material' => 'sometimes|nullable|string|max:255',
            'colour' => 'sometimes|nullable|string|max:255',
            'reserve_price' => 'sometimes|nullable|decimal:0,2|gte:start_price',
            'estimated_value' => 'sometimes|nullable|decimal:0,2',
            'start_price' => 'sometimes|nullable|decimal:0,2',
            'bid_increment' => 'sometimes|nullable|decimal:0,2',
            'start_time' => 'sometimes|nullable|date',
            'end_time' => 'sometimes|nullable|date|after_or_equal:start_time',
            'status' => ['sometimes', 'nullable', new Enum(AuctionStatusEnum::class)],
            'images' => ['sometimes', 'nullable', 'array'],
            'images.*' => ['required', 'image', 'max:1024'],
            'rule' => 'sometimes|nullable|string',
            'storefront' => ['sometimes', 'nullable', Rule::exists('storefronts', 'slug')],
            'business' => ['required', Rule::exists('users', 'id')],
        ];
    }
}
