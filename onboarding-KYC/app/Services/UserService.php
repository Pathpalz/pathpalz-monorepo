<?php

namespace App\Services;

use App\Models\User;
use Illuminate\Support\Facades\Hash;
use Tymon\JWTAuth\Facades\JWTAuth;
use Illuminate\Support\Facades\Storage;
use App\Models\Kyc;
use Illuminate\Support\Facades\Mail;
use Illuminate\Http\Request;
use Illuminate\Validation\Rule;
use Auth;
use Illuminate\Support\Facades\Http;
use Illuminate\Http\Exceptions\HttpResponseException;


class UserService
{
    /**
     * Register a new user and generate a JWT token.
     *
     * @param array $data
     * @return array
     */
     
    protected $baseUrl = 'https://auth.pathpalz.com/auth_server/public/';
    
    public function registerUser(array $data): array
{
    // Convert usertype to comma-separated string if it's an array
    $usertype = is_array($data['usertype']) ? implode(',', $data['usertype']) : $data['usertype'];

    // Create the user with hashed password
    $user = User::create([
        'service' => $data['service'] ?? null,
        'phone_number' => $data['phone_number'],
        'email' => $data['email'],
        'usertype' => $usertype,
        'password' => Hash::make($data['password']),
    ]);

    return ['user' => $user];
}



    public function generateOtp(User $user): bool
    {
        $otp = random_int(100000, 999999);
        
        // Update user with OTP and set expiration to 5 minutes from now
        $user->otp = $otp;
        $user->otp_expires_at = now()->addMinutes(5);
        $user->save();

        // Send OTP to user's email
        $data = ['otp' => $otp, 'email' => $user->email];
        Mail::send('Email.otp', $data, function ($message) use ($user) {
            $message->to($user->email)->subject('Your OTP for Palzync');
        });

        return true;
    }


public function loginViaOtp(string $email, string $otp): ?array
{
    $user = User::where('email', $email)
                ->where('otp', $otp)
                ->where('otp_expires_at', '>', now())
                ->first();

    if ($user) {
        // Clear OTP data
        $user->otp = null;
        $user->otp_expires_at = null;
        $user->save();

        // Generate JWT token and include usertype in its payload
        $customClaims = ['usertype' => $user->usertype];
        $token = JWTAuth::claims($customClaims)->fromUser($user);
        $refreshToken = $this->createRefreshToken($user);

        // Return the response
        return [
            'usertype' => $user->usertype,
            'user' => $user,
            'token' => $token,
            'refresh_token' => $refreshToken
        ];
    }

    return ['error' => 'Invalid OTP or OTP has expired'];
}
    

    protected function createRefreshToken(User $user): string
    {
        // Here, you can create a refresh token logic (could be a UUID or JWT).
        $refreshToken = bin2hex(random_bytes(32));

        // Store refresh token with an expiration date (for example, 14 days)
        $user->refresh_token = $refreshToken;
        $user->refresh_token_expires_at = now()->addDays(14);
        $user->save();

        return $refreshToken;
    }
    
    public function refreshToken(string $refreshToken): array
{
    // Validate refresh token
    $user = User::where('refresh_token', $refreshToken)
                ->where('refresh_token_expires_at', '>', now())
                ->first();

    if (!$user) {
        return ['error' => 'Invalid or expired refresh token'];
    }

    // Include custom claim 'usertype' in the token payload
    $customClaims = ['usertype' => $user->usertype];
    $token = JWTAuth::claims($customClaims)->fromUser($user);

    // Generate a new refresh token
    $newRefreshToken = $this->createRefreshToken($user); 

    return [
        'token' => $token,
        'refresh_token' => $newRefreshToken,
    ];
}





    /**
     * Attempt login with email and password, and send OTP on successful validation.
     *
     * @param string $email
     * @param string $password
     * @return bool|string
     */
    public function attemptLogin(string $email, string $password)
    {
        $user = User::where('email', $email)->first();

        if ($user && Hash::check($password, $user->password)) {
            $this->generateOtp($user);
            return true;
        }

        return false;
    }


public function updateUserProfile(User $user, Request $request) 
{
    $path = null;
    $baseUrl = 'https://auth.pathpalz.com/auth_server/public/';

    if ($request->hasFile('profile_image') && $request->file('profile_image')->isValid()) {
        $image = $request->file('profile_image');
        $relativePath = 'storage/profiles/' . $image->hashName();
        $image->move(public_path('storage/profiles'), $image->hashName());
        $path = $baseUrl . $relativePath;
        $user->profile_image = $path;
    }

    // Update user details
    $user->fill($request->except('profile_image'));
    $user->save();

    // Prepare data for service app
    $userData = [
        'id' => $user->id,
        'name' => $user->first_name . ' ' . $user->last_name,
        'email' => $user->email,
        'email_verified_at' => $user->email_verified_at,
        'password' => $user->password,
        'remember_token' => $user->remember_token,
        'first_name' => $user->first_name,
        'last_name' => $user->last_name,
        'street' => $user->street,
        'house_number' => $user->house_number,
        'city' => $user->city,
        'NI' => $user->nin,
        'bvn' => $user->bvn,
        'country' => $user->country,
        'phone_number' => $user->phone_number,
        'usertype' => $user->usertype,
        'latitude' => $user->latitude,
        'longitude' => $user->longitude,
        'device_token' => $user->device_token,
        'state' => $user->state,
    ];

    // Send data to service app via webhook
    Http::post('https://service.pathpalz.com/api/webhook/sync-user', $userData);

    return [
        'success' => true,
        'message' => 'Profile updated successfully.',
        'data' => $user->fresh(),
    ];
}

public function updateDriverKyc($user, array $data)
    {
        // Handle file uploads
        $fileFields = [
            'proof_of_address', 'driving_license', 'right_to_work_file', 'image_of_car_bike', 'other_means_of_id'
        ];

        foreach ($fileFields as $field) {
            if (isset($data[$field]) && $data[$field]->isValid()) {
                $fileName = $data[$field]->hashName();
                $relativePath = "kyc_files/{$fileName}";
                $data[$field]->move(public_path('kyc_files'), $fileName);
                $data[$field] = $this->baseUrl . $relativePath; // Full URL
            }
        }

        // Update or create KYC record
        return Kyc::updateOrCreate(
            ['user_id' => $user->id],
            $data
        );
    }

public function updateKYC(array $data)
{
    $user = Auth::user();

    // Ensure 'business' is added to usertype if not already present
    $userTypes = $user->usertype;
    if (!in_array('business', $userTypes)) {
        $userTypes[] = 'business';
        $user->usertype = $userTypes; // Will be converted to string via mutator
        $user->saveOrFail();
    }

    // Handle file uploads
    if (isset($data['identity_card']) && $data['identity_card']->isValid()) {
        $identityCardName = $data['identity_card']->hashName();
        $relativePath = 'identity_cards/' . $identityCardName;
        $data['identity_card']->move(public_path('identity_cards'), $identityCardName);
        $data['identity_card'] = $this->baseUrl . $relativePath;
    }

    if (isset($data['utility_bill']) && $data['utility_bill']->isValid()) {
        $utilityBillName = $data['utility_bill']->hashName();
        $relativePath = 'utility_bills/' . $utilityBillName;
        $data['utility_bill']->move(public_path('utility_bills'), $utilityBillName);
        $data['utility_bill'] = $this->baseUrl . $relativePath;
    }

    if (isset($data['business_registration_certificate']) && $data['business_registration_certificate']->isValid()) {
        $certificateName = $data['business_registration_certificate']->hashName();
        $relativePath = 'business_registration_certificate/' . $certificateName;
        $data['business_registration_certificate']->move(public_path('business_registration_certificate'), $certificateName);
        $data['business_registration_certificate'] = $this->baseUrl . $relativePath;
    }

    if (isset($data['proof_of_address']) && $data['proof_of_address']->isValid()) {
        $proofOfAddressName = $data['proof_of_address']->hashName();
        $relativePath = 'proof_of_address/' . $proofOfAddressName;
        $data['proof_of_address']->move(public_path('proof_of_address'), $proofOfAddressName);
        $data['proof_of_address'] = $this->baseUrl . $relativePath;
    }

    // Update or create the KYC profile
    $kycProfile = Kyc::updateOrCreate(
        ['user_id' => $user->id],
        $data
    );

    return $kycProfile->fresh();
}



public function getUserDetails()
{
    $user = Auth::user();

    if (!$user) {
        return null;
    }

    // Retrieve user data along with related KYC data
    $userData = User::with('Kyc')
        ->where('id', $user->id)
        ->first();

    if (!$userData) {
        return null;
    }

    // Normalize usertype to array if it's a string
    $usertype = $userData->usertype;
    $usertypeArray = is_array($usertype) ? $usertype : explode(',', $usertype);
    $usertypeArray = array_map('trim', $usertypeArray);

    // Check for 'business' role and pending KYC
    if (in_array('business', $usertypeArray)) {
        $kyc = $userData->Kyc;
        if ($kyc && $kyc->status === 'pending') {
            return array_merge([
                'message' => 'Since your usertype includes business, you need to complete KYC.',
                'kyc_status' => 'pending',
            ], $userData->toArray());
        }
    }

    // Default: return user data
    return $userData->toArray();
}



public function updateUsertype(Request $request): array
{
    $user = Auth::user();

    // Validate input
    $request->validate([
        'usertype' => ['required', 'string', Rule::notIn(['platform'])],
    ]);

    $newType = strtolower(trim($request->input('usertype')));
    // Convert existing usertypes to array
    $existingTypes = is_array($user->usertype)
        ? $user->usertype
        : explode(',', $user->usertype);
    $existingTypes = array_map('trim', $existingTypes);

    // Prevent updates if user has 'platform' type
    if (in_array('platform', $existingTypes)) {
        throw new \Exception('You cannot update the usertype to or from platform.');
    }

    // Business KYC enforcement
    if ($newType === 'business' && !in_array('business', $existingTypes)) {
        throw new HttpResponseException(response()->json([
            'message' => 'Since you didn\'t sign up as a business during onboarding, you need to perform business KYC.',
            'status' => 'error',
        ], 403));
    }

    // Remove existing occurrence of new type (compatible with PHP < 7.4)
    $filteredTypes = array_filter($existingTypes, function ($type) use ($newType) {
        return strtolower($type) !== $newType;
    });

    // Re-index the array to avoid gaps
    $filteredTypes = array_values($filteredTypes);

    // Prepend the newly selected type to the beginning
    array_unshift($filteredTypes, $newType);

    // Save the updated usertype array
    $user->usertype = $filteredTypes;
    $user->saveOrFail();

    // Regenerate token with updated claims
    JWTAuth::invalidate(JWTAuth::getToken());
    $customClaims = ['usertype' => $user->usertype];
    $newToken = JWTAuth::claims($customClaims)->fromUser($user);
    $refreshToken = $this->createRefreshToken($user);

    return [
        'message' => 'Usertype updated successfully.',
        'user' => $user,
        'token' => $newToken,
        'refresh_token' => $refreshToken,
    ];
}



   

}
