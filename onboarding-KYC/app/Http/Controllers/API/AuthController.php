<?php

namespace App\Http\Controllers\API;

use App\Http\Controllers\Controller;
use App\Http\Requests\RegisterUserRequest;
use App\Http\Requests\LoginRequest;
use App\Http\Requests\UpdateUserKYCRequest;
use App\Services\UserService;
use Illuminate\Http\Request;
use Illuminate\Http\JsonResponse;
use App\Http\Requests\UpdateUserProfileRequest;
use Illuminate\Support\Facades\Auth;
use Illuminate\Support\Facades\Mail;

class AuthController extends Controller
{
    protected $userService;

    public function __construct(UserService $userService)
    {
        $this->userService = $userService;
        
    }

    public function register(RegisterUserRequest $request): JsonResponse
    {
       
        $userData = $this->userService->registerUser($request->validated());

        return response()->json([
            'user' => $userData['user']
        ], 201);
    }

     /**
     * Attempt login and send OTP if credentials are valid.
     *
     * @param Request $request
     * @return JsonResponse
     */
    public function attemptLogin(LoginRequest $request): JsonResponse
    {
        $request->validate([
            'email' => 'required|email',
            'password' => 'required|min:8',
        ]);

        if ($this->userService->attemptLogin($request->email, $request->password)) {
            return response()->json(['message' => 'OTP sent successfully'], 200);
        }

        return response()->json(['message' => 'Invalid credentials'], 401);
    }


 * Login the user via OTP.
 *
 * @param LoginRequest $request
 * @return JsonResponse
 */
public function login(Request $request): JsonResponse
{
    $email = $request->email;
    $otp = $request->otp;
    $result = $this->userService->loginViaOtp($email, $otp);

    if (isset($result['error'])) {
        return response()->json(['message' => $result['error']], 401);
    }


    return response()->json([
        'token' => $result['token'],
        'refresh_token' => $result['refresh_token'],
        'expires_in' => config('jwt.ttl') * 60,
        'usertype' => $result['usertype'], 
    ], 200);
}

    /**
     * Refresh the access token using the refresh token.
     *
     * @param Request $request
     * @return JsonResponse
     */
    public function refresh(Request $request): JsonResponse
    {
        $request->validate(['refresh_token' => 'required']);

        $result = $this->userService->refreshToken($request->refresh_token);

        if (isset($result['error'])) {
            return response()->json(['message' => $result['error']], 401);
        }

        return response()->json([
            'token' => $result['token'],
            'refresh_token' => $result['refresh_token'],
            'expires_in' => config('jwt.ttl') * 60,
        ], 200);
    }
    

public function updateProfile(UpdateUserProfileRequest $request): JsonResponse
{
    $user = Auth::user();

    $updatedUser = $this->userService->updateUserProfile($user, $request);

    return response()->json([
        'success' => true,
        'message' => 'Profile updated successfully.',
        'data' => $updatedUser,
    ]);
}


    public function updateKYC(UpdateUserKYCRequest $request): JsonResponse
    {
        $data = $request->validated();

        // Process KYC update via service
        $kycProfile = $this->userService->updateKYC($data);

        return response()->json([
            'success' => true,
            'message' => 'KYC profile updated successfully.',
        ]);
    }


     /**
     * Get the authenticated user's details.
     *
     * @return JsonResponse
     */
    public function getUserDetails(): JsonResponse
    {
        $userDetails = $this->userService->getUserDetails();

        if (!$userDetails) {
            return response()->json(['error' => 'User not found'], 404);
        }

        return response()->json(['user' => $userDetails], 200);
    }


     /**
     * Update the usertype for the authenticated user.
     *
     * @param  Request  $request
     * @return JsonResponse
     */
    public function updateUsertype(Request $request): JsonResponse
    {
        $userSwitched =  $this->userService->updateUsertype($request);
        return response()->json(['data' => $userSwitched], 200);
    }


  //logout function

     public function logout()
     {
         if (Auth::check()) {
             Auth::user()->tokens->each(function ($token, $key) {
                 $token->delete();
             });

             return response()->json(["status" => "success", "error" => false, "message" => "Success! You are logged out."], 200);
         }

         return response()->json(["status" => "failed", "error" => true, "message" => "Failed! You are already logged out."], 403);
     }
    
    public function updateDriverKyc(Request $request): JsonResponse
{
    $user = Auth::user();

    // Check if the user is a driver
    if ($user->usertype !== 'driver') {  
        return response()->json([
            'success' => false,
            'message' => 'You must be a driver to update KYC information.',
        ], 403); 
    }

    // Validate the request data
    $request->validate([
        'vehicle_registration_number' => 'required|string|max:255',
        'nationality' => 'required|string|max:255',
        'identity_card' => 'required|file|mimes:jpg,png,pdf|max:2048',
        'identity_card_no' => 'required|string|max:255',
        'make_of_car' => 'required|string|max:255',
        'year_model' => 'required|integer|min:1900|max:' . date('Y'),
        'type_of_car' => 'required|string|max:255',
        'right_to_work_type' => 'required|string|max:255',
        'proof_of_address' => 'required|file|mimes:jpg,png,pdf|max:2048',
        'driving_license' => 'required|file|mimes:jpg,png,pdf|max:2048',
        'right_to_work_file' => 'nullable|file|mimes:jpg,png,pdf|max:2048',
        'image_of_car_bike' => 'required|file|mimes:jpg,png|max:2048',
        'other_means_of_id' => 'nullable|string|max:255',
        'national_insurance_number' => 'required|string|max:255',
    ]);

    // Process the KYC update
    $kycData = $request->all();
    $updatedKyc = $this->userService->updateDriverKyc($user, $kycData);

    // Return the success response
    return response()->json([
        'success' => true,
        'message' => 'KYC updated successfully.',
        'data' => $updatedKyc,
    ]);
}


}
