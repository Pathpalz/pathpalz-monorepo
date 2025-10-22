<?php

namespace App\Http\Requests;

use App\Enums\AuctionConditionEnum;
use App\Enums\AuctionStatusEnum;
use Illuminate\Foundation\Http\FormRequest;
use Illuminate\Validation\Rules\Enum;

class AdminListAuctionRequest extends FormRequest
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
            'min_price' => 'nullable|decimal:0,2',
            'max_price' => 'nullable|decimal:0,2|gte:min_price',
            'per_page' => 'nullable|integer|min:1',
            'status' => ['nullable', new Enum(AuctionStatusEnum::class)],
            'condition' => ['nullable', 'string', new Enum(AuctionConditionEnum::class)],
            'brand' => 'nullable|string',
            'category' => 'nullable|exists:auction_categories,slug',
            'closing_date' => 'nullable|date',
            'search' => 'nullable|string',
            'business' => 'sometimes|nullable|exists:users,id',
        ];
    }
}
