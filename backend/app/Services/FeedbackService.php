<?php

namespace App\Services;

use App\Models\Feedback;
use App\Models\AdminReply;
use App\Models\UserReply;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Auth;
use App\Traits\DBQueryTrait;
use App\Traits\GetAuthUserProfileTrait;
use App\Http\Resources\FeedbackResource;
use App\Http\Resources\ReplyResource;
use Illuminate\Support\Facades\Storage;



class FeedbackService
{

    use GetAuthUserProfileTrait;
    use DBQueryTrait; 
    
    
     /**
     * Retrieve all feedback.
     */
    public function getAllFeedback()
    {
        $feedback = Feedback::with('user')->orderBy('created_at', 'desc')->get();
        return FeedbackResource::collection($feedback);
    }

    /**
     * Retrieve all replies for a specific feedback.
     */
    public function getFeedbackResponses($feedbackId)
    {
        $feedback = Feedback::find($feedbackId);

        if (!$feedback) {
            return null;
        }

        $userReplies = UserReply::where('feedback_id', $feedbackId)->get();
        $adminReplies = AdminReply::where('feedback_id', $feedbackId)->get();

        return [
            'feedback' => new FeedbackResource($feedback),
            'user_replies' => ReplyResource::collection($userReplies),
            'admin_replies' => ReplyResource::collection($adminReplies),
        ];
    }



	public function getAllFeedbacks(Request $request)
{
        // Access the authenticated user's id
        $userId = request()->user['id'];

        // Use the user id to retrieve feedbacks
        return Feedback::where('user_id', $userId)
            ->orderBy('created_at', 'asc')
            ->paginate($request->query('per_page', 10));
}

    public function storeFeedback(array $data)
    {
        $data['user_id'] = request()->user['id'];
        return Feedback::create($data);
    }

    public function getFeedbackById($id)
    {
        return Feedback::findOrFail($id);
    }

    public function updateFeedback($id, array $data)
    {
        $feedback = Feedback::findOrFail($id);
        $feedback->update($data);
        return $feedback;
    }

    public function deleteFeedback($id)
    {
        Feedback::findOrFail($id)->delete();
    }

public function replyToFeedback($feedbackId, $comment, $images = [])
    {
        $userId = request()->user['id'];
        $feedback = Feedback::findOrFail($feedbackId);

        // Upload images and get public URLs
        $imagePaths = $this->uploadImages($images, 'feedback_replies');

        // Create and return the admin reply
        return AdminReply::create([
            'feedback_id' => $feedback->id,
            'admin_id' => $userId,
            'description' => $comment,
            'user_id' => $feedback->user_id,
            'images' => $imagePaths, 
        ]);
    }
    
 public function userReplyToAdmin($feedbackId, $description, $images = [])
{
    $feedback = Feedback::findOrFail($feedbackId);  

    // Upload images and get public URLs
    $imagePaths = $this->uploadImages($images, 'user_replies');  

    // Create and return the user reply
    return UserReply::create([
        'feedback_id' => $feedback->id,
        'admin_id' => $feedback->admin_id,
        'description' => $description,
        'images' => $imagePaths,  // Save as array directly, not as JSON string
    ]);
}




   private function uploadImages($images, $folder)
{
    $imagePaths = [];

    if (!empty($images)) {
        foreach ($images as $image) {
            // Store the image in the public directory
            $filePath = $image->store($folder, 'public');
            
            // Custom URL for the image
            $imagePaths[] = 'https://service.pathpalz.com/service/storage/app/public/' . $filePath;
        }
    }

    return $imagePaths;
}

  public function markFeedbackAsCompleted($feedbackId, $status)
	{
    // Retrieve the feedback by ID
    $feedback = Feedback::findOrFail($feedbackId);

    // Update the status to the provided value
    $feedback->status = $status;
    $feedback->save();

    return $feedback;
	}




}
