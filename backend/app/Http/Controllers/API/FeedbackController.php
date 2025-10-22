<?php

namespace App\Http\Controllers\API;

use App\Http\Controllers\Controller;
use App\Mail\AdminMail;
use App\Mail\UserReplyMail;
use App\Models\AdminReply;
use App\Models\Feedback;
use App\Models\User;
use App\Services\FeedbackService;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Auth;
use Illuminate\Support\Facades\Mail;
use App\Mail\FeedbackMail;
use Illuminate\Support\Facades\Storage;

class FeedbackController extends Controller

{ 
    protected $feedbackService;

    public function __construct(FeedbackService $feedbackService)
    {

        $this->feedbackService = $feedbackService;
    }
    
    /**
     * Get all feedback for admin.
     */
    public function getAllFeedback()
    {
        $feedback = $this->feedbackService->getAllFeedback();
        
        return response()->json([
            'success' => true,
            'message' => 'All feedback retrieved successfully',
            'data' => $feedback,
        ]);
    }

    /**
     * Get all replies to a specific feedback (Admin -> Seller, Seller -> Admin)
     */
    public function getFeedbackResponses($id)
    {
        $responses = $this->feedbackService->getFeedbackResponses($id);

        if (!$responses) {
            return response()->json([
                'success' => false,
                'message' => 'Feedback not found',
            ], 404);
        }

        return response()->json([
            'success' => true,
            'message' => 'Feedback responses retrieved successfully',
            'feedback' => $responses['feedback'],
            'user_replies' => $responses['user_replies'],
            'admin_replies' => $responses['admin_replies'],
        ]);
    }
    

    public function index(Request $request): \Illuminate\Http\JsonResponse
    {
        $feedbacks = $this->feedbackService->getAllFeedbacks($request);
        return response()->json(['message' => 'Success', 'data' => $feedbacks], 200);
    }
    
    
   public function store(Request $request): \Illuminate\Http\JsonResponse
{
    $validated = $request->validate([
        'description' => 'required|string',
        'severity' => 'required|string',
        'rating' => 'required|integer|min:1|max:5',
    ]);

    $validated['status'] = 'progress';

    // Handle images (multiple or single)
    if ($request->hasFile('images')) {
        $imagePaths = [];
        foreach ($request->file('images') as $image) {
            $path = $image->store('feedback_images', 'public');
            $imagePaths[] = 'https://service.pathpalz.com/service/storage/app/public/' . $path;
        }
        $validated['images'] = $imagePaths;
    }

    $feedback = $this->feedbackService->storeFeedback($validated);
    $adm = "info@pathpalz.com";
    Mail::to($adm)->send(new FeedbackMail($feedback));

    return response()->json(['message' => 'Feedback submitted successfully', 'data' => $feedback], 201);
}


    public function update(Request $request, $id): \Illuminate\Http\JsonResponse
    {
        try {
            $feedback = $this->feedbackService->updateFeedback($id, $request->all());
           return response()->json(['message' => 'Feedback updated successfully', 'data' => $feedback], 201);
        } catch (\Exception $e) {
           return response()->json(['message' => 'error updating feedback'], 500);
        }
    }
    
   public function destroy($id): \Illuminate\Http\JsonResponse
{
    try {
        $this->feedbackService->deleteFeedback($id);
        return response()->json(['message' => 'Feedback deleted successfully'], 200);
    } catch (\Exception $e) {
        return response()->json([
            'message' => 'Error deleting feedback.',
            'error' => $e->getMessage()
        ], 500);
    }
}


    public function show($id): \Illuminate\Http\JsonResponse
    {
        $feedback = $this->feedbackService->getFeedbackById($id);
        return response()->json(['message' => 'Success', 'data' => $feedback], 200);
    }
    
    
     public function reply(Request $request, $id)
    {
        $validated = $request->validate([
            'description' => 'sometimes',
            'images' => 'nullable', 
            'images.*' => 'nullable|image|mimes:jpeg,png,jpg,gif|max:2048' 
        ]);


        $adminReply = $this->feedbackService->replyToFeedback($id, $validated['description'], $request->file('images'));

        // Retrieve feedback user email
        $userFeedback = Feedback::findOrFail($id);
        $userFeedbackEmail = User::findOrFail($userFeedback->user_id)->email;

        // Send email notification
        Mail::to($userFeedbackEmail)->send(new AdminMail($adminReply));

        return response()->json([
            'message' => 'Admin reply submitted successfully',
            'data' => $adminReply
        ], 201);
    }

    public function AdminReplies($id): \Illuminate\Http\JsonResponse
    {
        $feedback = AdminReply::where('feedback_id', $id)->first();
        return response()->json(['message' => 'Success', 'data' => $feedback], 200);
    }

    public function AdminReplyPerUser(): \Illuminate\Http\JsonResponse
    {
        $userId = Auth::user()->getAuthIdentifier();
        $feedback = AdminReply::where('user_id', $userId)->get();
        return response()->json(['message' => 'Success', 'data' => $feedback], 200);
    }

   


 public function userReply(Request $request, $feedback_id): \Illuminate\Http\JsonResponse
{
    // Validate the request
    $validated = $request->validate([
        'description' => 'sometimes',  // Description is required
        'images' => 'nullable', 
        'images.*' => 'nullable|image|mimes:jpeg,png,jpg,gif|max:2048'  // Validate each image
    ]);

    // Call the service to handle the user reply submission
    $userReply = $this->feedbackService->userReplyToAdmin($feedback_id, $validated['description'], $request->file('images') ?? []);

    // Send an email notification to the admin about the user reply
    $adminEmail = "projectgo295@gmail.com";  // Admin email
    Mail::to($adminEmail)->send(new UserReplyMail($userReply));

    // Return response with the user reply data
    return response()->json([
        'message' => 'User reply submitted successfully',
        'data' => $userReply
    ], 201);
}
    

	public function markAsCompleted(Request $request, $feedbackId)
{
    $request->validate([
        'status' => 'required|string|in:unresolved,resolved,progress',
    ]);

    // Call the service to mark feedback as completed
    $feedback = $this->feedbackService->markFeedbackAsCompleted($feedbackId, $request->input('status'));

    return response()->json(['message' => 'Feedback status updated to completed', 'data' => $feedback], 200);
}

}
