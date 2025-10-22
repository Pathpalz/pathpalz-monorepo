<?php

namespace App\Http\Controllers\API;

use App\Http\Controllers\Controller;
use App\Models\User;
use Illuminate\Notifications\DatabaseNotification;
use Illuminate\Http\JsonResponse;

class NotificationController extends Controller
{
    public function allNotifications(): JsonResponse
    {
        $user = User::find(request()->user['id']);
        return response()->json($user->notifications);
    }
    
    
 

    public function unreadNotifications(): JsonResponse
    {
        $user = User::find(request()->user['id']);
        return response()->json($user->unreadNotifications);
    }

    public function markAsRead(DatabaseNotification $notification): JsonResponse
    {
        if (request()->user['id'] !== $notification->notifiable_id || $notification->notifiable_type !== 'App\\Models\\User') {
            return response()->json(['message' => 'Unauthorized'], 403);
        }

        $notification->markAsRead();
        return response()->json(['message' => 'Notification marked as read successfully']);
    }

    public function markAllAsRead(): JsonResponse
    {
        $user = User::find(request()->user['id']);
        $user->unreadNotifications()->update(['read_at' => now()]);
        return response()->json(['message' => 'Notifications marked as read successfully.']);
    }

    public function deleteANotification(DatabaseNotification $notification): JsonResponse
    {
        if (request()->user['id'] !== $notification->notifiable_id || $notification->notifiable_type !== 'App\\Models\\User') {
            return response()->json(['message' => 'Unauthorized'], 403);
        }

        $notification->delete();
        return response()->json(['message' => 'Notification deleted successfully']);
    }

    public function deleteAllNotifications(): JsonResponse
    {
        $user = User::find(request()->user['id']);
        $user->notifications()->delete();
        return response()->json(['message' => 'All notifications deleted successfully.']);
    }
}
