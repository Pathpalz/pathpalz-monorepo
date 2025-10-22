<?php

namespace App\Http\Controllers\API;

use App\Http\Controllers\Controller;
use Illuminate\Http\Request;
use Illuminate\Http\JsonResponse; // Import JsonResponse
use App\Services\ForgotService;
use Illuminate\Support\Facades\Hash;
use App\Models\User;
use Illuminate\Support\Str;
use DB;
use Mail;


class ForgotpasswordController extends Controller
{
    
    
   public function forgotPassword(Request $request)
{
    $email = $request->input('email');

    // Check if the user exists
    if (User::where('email', $email)->doesntExist()) {
        return response([
            'message' => 'User does not exist.',
        ], 404);
    }

    $token = Str::random(10);

    try {
        // Update or Insert reset token
        DB::table('password_resets')->updateOrInsert(
            ['email' => $email],
            [
                'token' => $token,
                'created_at' => now(),
            ]
        );
        

        $data = [
            'token' => $token,
            'email' => $email,
        ];

        // Send email
        Mail::send('Email.forgot', $data, function ($message) use ($email) {
            $message->to($email);
            $message->subject('Palznyn: Reset Password');
        });

        return response([
            'message' => 'Reset password email sent successfully.',
        ], 200);
    } catch (\Exception $exception) {
        return response([
            'message' => $exception->getMessage(),
        ], 400);
    }
}

    public function resetPassword(Request $request){

       $token = $request->input('token');

        if(!$passwordReset = DB::table('password_resets')->where('token', $token)->first())
        {
            return response ([
                'message' => 'Invalid token !'
            ], 403);
        }


        /** @var User $user  */


        $user = User::where('email', $passwordReset->email)->first();

        if(!$user)
        {
            return response([
                'message' => 'User doesn\'t exist'
            ], 403);
        }
        

        $user->password = Hash::make($request->input('password'));
        $user->save();

         return response()->json([
            'success' => true,
            'message' => 'Password reset successfully.',
        ]);

    }
}
