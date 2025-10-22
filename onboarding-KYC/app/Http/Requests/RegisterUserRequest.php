<?php

namespace App\Http\Requests;

use Illuminate\Foundation\Http\FormRequest;

class RegisterUserRequest extends FormRequest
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
            'service' => 'string|required',
            'phone_number' => 'string|unique:users|required',
            'email' => 'required|email|unique:users,email',
            'usertype' => 'required|array',
            'usertype.*' => 'string|distinct|in:user,business',
            'password' => 'required|min:8|confirmed',
            'password_confirmation' => 'required|same:password',
        ];
    }
    
}

