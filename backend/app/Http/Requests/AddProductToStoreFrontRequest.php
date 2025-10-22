<?php

namespace App\Http\Requests;

use Illuminate\Foundation\Http\FormRequest;

class AddProductToStoreFrontRequest extends FormRequest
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
    //         'product' => ['required', 'exists:products,slug'],
    //         'storefront' => ['required', 'exists:storefronts,slug'],
    //     ];
    // }
    
    
    public function rules()
{
    return [
        'product' => [
            'required',
            function ($attribute, $value, $fail) {
                $exists = \App\Models\Product::where('id', $value)
                            ->orWhere('slug', $value)
                            ->exists();
                if (!$exists) {
                    $fail('The selected product is invalid.');
                }
            },
        ],
        'storefront' => [
            'required',
            function ($attribute, $value, $fail) {
                $exists = \App\Models\Storefront::where('id', $value)
                            ->orWhere('slug', $value)
                            ->exists();
                if (!$exists) {
                    $fail('The selected storefront is invalid.');
                }
            },
        ],
    ];
}
}

