<?php

namespace App\Http\Controllers\API\General;

use App\Http\Controllers\Controller;
use App\Models\GeneralFeedback;
use App\Models\User;
use App\Notifications\AdminInAppNotificationForPlatformFeedbackForm;
use App\Notifications\PlatformOverallFeedbackFormNotification;
use Illuminate\Http\JsonResponse;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Notification;

class PlatformOverallFeedbackController extends Controller
{
    public function submitFeedback(Request $request): JsonResponse
    {
        $validatedData = $request->validate([
            'name' => 'required|string|max:255',
            'rating' => 'required|integer|min:1|max:5',
            'comment' => 'required|string',
        ]);

        try {
            GeneralFeedback::query()->create($validatedData);
            Notification::route('mail', [
                'info@pathpalz.com' => 'Pathpalz',
            ])->notify(new PlatformOverallFeedbackFormNotification($validatedData['name'], $validatedData['rating'],
                $validatedData['comment']));

            // In App Notification To Admin
            $adminUsers = User::query()->where('usertype', '=', 'platform')->get();
            if ($adminUsers->isNotEmpty()) {
                Notification::send($adminUsers, new AdminInAppNotificationForPlatformFeedbackForm($validatedData['name'], $validatedData['rating'],
                    $validatedData['comment']));
            }
            return response()->json(['message' => "Feedback submitted successfully, thank you for your valued comment."]);
        } catch (\Exception $e) {
            return response()->json(['message' => "Something went wrong, please try again later."], 422);
        }
    }
}
