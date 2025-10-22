<?php

namespace App\Http\Requests;

use Illuminate\Foundation\Http\FormRequest;
use Illuminate\Validation\Rule;

class UpdateBidRequest extends FormRequest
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
            'current_bid' => 'sometimes|nullable|decimal:0,2',
            'auto_bid' => 'required|boolean',
            'maximum_bid_amount' => [Rule::requiredIf($this->input('auto_bid') === true), 'decimal:0,2'],
            'bid_increment_amount' => [Rule::requiredIf($this->input('auto_bid') === true), 'decimal:0,2'],
        ];
    }
}
