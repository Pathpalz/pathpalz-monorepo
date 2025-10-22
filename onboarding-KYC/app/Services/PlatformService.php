<?php

namespace App\Services;

use App\Models\User;
use App\Models\Kyc;
use Illuminate\Support\Facades\Hash;
use Illuminate\Http\JsonResponse;
use Illuminate\Validation\ValidationException;
use Illuminate\Http\Request;
use Illuminate\Pagination\LengthAwarePaginator;
use Illuminate\Validation\Rule;
use Illuminate\Support\Facades\Mail;
use App\Mail\AccountStatusChangedMail;
use Exception;

use Carbon\Carbon;




class PlatformService
{
    
    /**
     * Register an admin user.
     *
     * @param Request $request
     * @return JsonResponse
     * @throws ValidationException
     */
    public function platformRegister(Request $request): JsonResponse
    {
        // Validate the request for admin registration
        $request->validate([
            'phone_number' => 'string|unique:users|required',
            'email' => 'required|email|unique:users',
            'password' => [
                'required',
                'confirmed',
                'min:8',
                'regex:/^(?=.*?[A-Z])(?=.*?[a-z])(?=.*?[0-9])(?=.*?[#?!@$%^&*-]).{6,}$/',
            ],
            'password_confirmation' => 'required|same:password',
        ]);

        // Create an admin user
        $user = new User([
            'phone_number' => $request->phone_number,
            'email' => $request->email,
            'usertype' => 'platform',
            'password' => Hash::make($request->password),
        ]);
        $user->save();

        return response()->json(['message' => 'Admin user has been registered. Thank you', 'data' => $user], 200);
    }
    
    public function getAllUsersWithKyc(
        int $perPage = 10,
        int $page = 1,
        ?string $status = null,
        ?string $search = null
    ): LengthAwarePaginator {
        // Base query: users with 'martzync' service and KYC relationship
        $query = User::with('kyc')
            ->where('service', 'martzync');
    
        // Filter by KYC status
        if ($status) {
            $query->whereHas('kyc', function ($q) use ($status) {
                $q->where('status', $status);
            });
        }
    
        // Search filter (name or email, partial match)
        if (!empty($search)) {
            $query->where(function ($q) use ($search) {
                $q->where('first_name', 'like', "%{$search}%")
                  ->orWhere('last_name', 'like', "%{$search}%")
                  ->orWhere('email', 'like', "%{$search}%");
            });
        }
    
        // Paginate
        return $query->paginate($perPage, ['*'], 'page', $page);
    }


    
 /**
 * Retrieve a user by ID or email, including related KYC data.
 *
 * @param mixed $identifier
 * @return JsonResponse
 */
public function getUserByIdOrEmail($identifier): JsonResponse
{
    $user = User::with('Kyc')
        ->where('id', $identifier)
        ->orWhere('email', $identifier)
        ->first();

    if (!$user) {
        return response()->json([
            'success' => false,
            'message' => 'User not found.',
        ], 404);
    }

    return response()->json([
        'success' => true,
        'message' => 'User retrieved successfully.',
        'data' => $user,
    ], 200);
}


    public function updateStatus(int $userId, array $data): Kyc
    {
        // Retrieve the KYC record for the given user ID
        $kyc = Kyc::where('user_id', $userId)->firstOrFail();
    
        // Update the KYC status and status description
        $kyc->status = $data['status']; 
        $kyc->status_description = $data['status_description'] ?? null; 
        $kyc->save();
        
        // Send email to the user
        $user = $kyc->user; 
        $this->sendKycStatusEmail($user->email, $kyc);
    
        // Return the updated KYC object
        return $kyc;
    }
    
    
    protected function sendKycStatusEmail(string $email, Kyc $kyc): void
{
    $subject = 'KYC Status Update';
    $data = [
        'status' => $kyc->status,
        'description' => $kyc->status_description,
    ];

    Mail::send('Email.kyc_status_updated', $data, function ($mail) use ($email, $subject) {
        $mail->to($email)
             ->subject($subject);
    });
}

public function statusUpdate(int $userId, string $status)
{
    $allowedStatuses = ['active', 'inactive', 'suspended'];
    
    if (!in_array($status, $allowedStatuses)) {
        return ['error' => 'Invalid status provided.'];
    }

    $user = User::find($userId);

    if (!$user) {
        return ['error' => 'User not found.'];
    }

    $user->status = $status;
    $user->save();

    // Send notification email
    Mail::to($user->email)->send(new AccountStatusChangedMail($user, $status));

    return ['success' => true, 'user' => $user];
}


   public function remindIncompleteKyc(int $userId): array
    {
        $user = User::find($userId);
        if (!$user) {
            throw new Exception('User not found.');
        }

        $kyc = Kyc::where('user_id', $userId)->first();
        $lastVisit = Carbon::parse($user->updated_at)->format('F j, Y g:i A');

        if (!$kyc) {
            $this->sendReminderEmail($user, $lastVisit);

            return [
                'status' => 'email_sent_no_kyc_record',
                'missing_fields_count' => 'all',
            ];
        }

        $kycFields = [
            'identity_card',
            'identity_card_no',
            'nationality',
            'marital_status',
            'business_registration_number',
            'business_registration_certificate',
            'utility_bill',
            'proof_of_address',
            'vehicle_registration_number',
            'make_of_car',
            'year_model',
            'type_of_car',
            'right_to_work_type',
            'driving_license',
            'right_to_work_file',
            'image_of_car_bike',
            'other_means_of_id',
            'national_insurance_number',
        ];


        $nullCount = collect($kycFields)
        ->filter(function ($field) use ($kyc) {
            return is_null($kyc->$field);
        })
        ->count();


        if ($nullCount >= 5) {
            $this->sendReminderEmail($user, $lastVisit);

            return [
                'status' => 'email_sent',
                'missing_fields_count' => $nullCount,
            ];
        }

        return [
            'status' => 'kyc_mostly_complete',
            'missing_fields_count' => $nullCount,
        ];
    }
    

    protected function sendReminderEmail($user, $lastVisit): void
    {
        Mail::send('Email.kyc_reminder', [

            'email' => $user->email ?? 'User',
            'lastVisit' => $lastVisit,
        ], function ($message) use ($user) {
            $message->to($user->email)
                    ->subject('Complete Your KYC to Start Selling');
        });
    }


}
