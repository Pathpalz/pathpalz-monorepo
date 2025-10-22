<?php

namespace App\Services;

use App\Models\User;
use App\Notifications\GeneralNotification;
use Illuminate\Support\Facades\Notification;

class NotificationService
{
    public function sendGeneralNotification($userId, $subject, $message, $url = null): void
    {
        $user = User::find($userId);
        if ($user) {
            Notification::send($user, new GeneralNotification($subject, $message, $url));
        }
    }
}
