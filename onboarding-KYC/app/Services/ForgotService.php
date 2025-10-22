<?php

namespace App\Services;

use App\Models\User;
use Illuminate\Support\Facades\DB;
use Illuminate\Support\Facades\Mail;
use Illuminate\Support\Str;
use Illuminate\Support\Facades\Hash;

class ForgotService
{
    public function forgotPassword($email)
{
    if (User::where('email', $email)->doesntExist()) {
        return ['error' => 'User doesn\'t exist'];
    }

    $token = Str::random(10);

    // Remove the existing password reset record if it exists
    DB::table('password_resets')->where('email', $email)->delete();

    // Now insert the new record
    DB::table('password_resets')->insert([
        'email' => $email,
        'token' => $token,
        'created_at' => now(),
    ]);

    $data = [
        'token' => $token,
        'email' => $email
    ];

    // Send email
    Mail::send('Email.forgot', $data, function ($message) use ($data) {
        $message->to($data['email']);
        $message->subject('Pathpalz-Auth-Service: Reset Password');
    });

    return ['success' => 'OTP sent successfully. Check your email.'];
}


public function resetPassword($token, $newPassword)
{
    // Check if the token exists in the password_resets table
    $passwordReset = DB::table('password_resets')->where('token', $token)->first();

    if (!$passwordReset) {
        throw new \Exception('Invalid token!');
    }

    // Find the user associated with the email from the password reset record
    $user = User::where('email', $passwordReset->email)->first();

    if (!$user) {
        throw new \Exception('User doesn\'t exist');
    }

    // Update the user's password
    $user->password = Hash::make($newPassword);
    $user->save();

    // Optionally, delete the password reset entry after use
    DB::table('password_resets')->where('email', $passwordReset->email)->delete();

    return $user; // You may want to return something more specific here
}

}
