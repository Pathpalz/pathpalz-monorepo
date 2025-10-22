<?php

namespace App\Http\Controllers\API\General;

use App\Http\Controllers\Controller;
use App\Notifications\ContactFormNotification;
use Illuminate\Http\JsonResponse;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Notification;

class ContactFormController extends Controller
{
    public function submitForm(Request $request): JsonResponse
    {
        $validatedData = $request->validate([
            'name' => 'required|string|max:255',
            'email' => 'required|email',
            'subject' => 'required|string',
            'message' => 'required|string',
        ]);

        try {
            Notification::route('mail', [
                'info@pathpalz.com' => 'Pathpalz',
            ])->notify(new ContactFormNotification($validatedData['name'], $validatedData['email'],
                $validatedData['subject'], $validatedData['message']));
            return response()->json(['message' => "Form submitted successfully, we will get back to you shortly."]);
        } catch (\Exception $e) {
            return response()->json(['message' => "Something went wrong, please try again later."], 422);
        }
    }
}
