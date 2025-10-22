<?php

namespace App\Http\Controllers\API\Admin;

use App\Http\Controllers\Controller;
use App\Models\GeneralFeedback;
use Illuminate\Http\JsonResponse;
use Illuminate\Http\Request;

class AdminPlatformOverallFeedbackController extends Controller
{
    public function index(Request $request): JsonResponse
    {
        $request->validate(['per_page' => 'nullable|integer|min:1']);
        $perPage = $request->input('per_page', 30);
        $all_general_feedbacks = GeneralFeedback::query()->paginate($perPage);
        return response()->json($all_general_feedbacks);
    }

    public function show($feedback): JsonResponse
    {
        $feedback = GeneralFeedback::query()->find($feedback);
        if (!$feedback) {
            return response()->json(['message' => "Feedback not found"], 404);
        }
        return response()->json(['data' => $feedback]);
    }
}
