<?php

namespace App\Http\Controllers\API;

use App\Http\Controllers\Controller;
use Illuminate\Http\Request;
use App\Services\PlatformService;
use Illuminate\Http\JsonResponse;
use Exception;


class PlatformController extends Controller
{
    //


    protected $platformService;

    /**
     * PlatformController constructor.
     *
     * @param PlatformService $platformService
     */
    public function __construct(PlatformService $platformService)
    {
        $this->platformService = $platformService;
    }

    /**
     * Register an admin user.
     *
     * @param Request $request
     * @return JsonResponse
     */
    public function platformRegister(Request $request): \Illuminate\Http\JsonResponse
    {
        return $this->platformService->platformRegister($request);
    }


     /**
     * Get all users with their KYC data.
     *
     * @return JsonResponse
     */
    // public function getAllUsersWithKyc(Request $request): \Illuminate\Http\JsonResponse
    // {

    //     $perPage = $request->query('perPage', 10); 
    //     $page = $request->query('page', 1); 
    //     $allUsers = $this->platformService->getAllUsersWithKyc();

    //     return response()->json(['users' => $allUsers], 200);
    // }


        public function getAllUsersWithKyc(Request $request): JsonResponse
        {
            $perPage = (int) $request->query('perPage', 10);
            $page = (int) $request->query('page', 1);
            $status = $request->query('status');   // e.g. "Verified", "Pending", "Rejected"
            $search = $request->query('search');   // e.g. "john"
        
            $users = $this->platformService->getAllUsersWithKyc($perPage, $page, $status, $search);
        
            return response()->json([
                'users' => $users
            ], 200);
        }


     /**
     * Update the KYC status for a user.
     *
     * @param Request $request
     * @param int $userId
     * @return JsonResponse
     */

  public function updateStatus(Request $request, int $userId): \Illuminate\Http\JsonResponse

{
    $request->validate([
        'status' => 'required|string',
        'status_description' => 'nullable|string',
    ]);

    $data = [
        'status' => $request->input('status'),
        'status_description' => $request->input('status_description'),
    ];

    $kyc = $this->platformService->updateStatus($userId, $data);

    if (!$kyc) {

        return response()->json([
            'error' => 'User has not submitted KYC.',
            'user_id' => $userId,
        ], 400); 
    }

    return response()->json([
        'message' => 'KYC status updated successfully.',
        'data' => $kyc
    ], 200);
}

 /**
 * Get a user by ID or email.
 *
 * @param mixed $identifier
 * @return JsonResponse
 */
public function getUserByIdOrEmail($identifier): JsonResponse
{
    return $this->platformService->getUserByIdOrEmail($identifier);
}

/**
 * Update a user's status (activate, deactivate, suspend).
 *
 * @param Request $request
 * @return JsonResponse
 */
public function statusUpdate(Request $request): JsonResponse
{
    $request->validate([
        'user_id' => 'required|integer|exists:users,id',
        'status' => 'required|string|in:active,inactive,suspended',
    ]);
    

    $result = $this->platformService->statusUpdate($request->user_id, $request->status);

    if (isset($result['error'])) {
        return response()->json(['message' => $result['error']], 400);
    }

    return response()->json([
        'success' => true,
        'message' => 'User status updated successfully.',
        'user' => $result['user'],
    ]);
}

 public function remindIncompleteKyc(Request $request): JsonResponse
    {
        $request->validate([
            'user_id' => 'required|exists:users,id',
        ]);

        try {
            $result = $this->platformService->remindIncompleteKyc((int) $request->user_id);

            return response()->json([
                'message' => 'Reminder check completed.',
                'result' => $result
            ], 200);
        } catch (Exception $e) {
            return response()->json([
                'message' => $e->getMessage()
            ], 400);
        }
    }



}
