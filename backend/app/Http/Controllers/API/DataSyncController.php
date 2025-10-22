<?php

namespace App\Http\Controllers\API;

use App\Http\Controllers\Controller;
use Exception;
use Illuminate\Http\JsonResponse;
use Illuminate\Http\Request;
use App\Models\User;
use Illuminate\Support\Facades\Validator;
use App\Http\Requests\BankRequest;
use App\Models\Bank;
use Auth;
use Illuminate\Support\Facades\Http;
use App\Services\PaythruService;


class DataSyncController extends Controller
{

public function syncUser(Request $request)
{

    // Validate incoming data
    $validated = Validator::make($request->all(), [
        'id'              => 'required|integer',
        'name'            => 'nullable|string|max:255',
        'email'           => 'required|email|max:255',
        'email_verified_at' => 'nullable|date',
        'password'        => 'nullable|string|max:255',
        'remember_token'  => 'nullable|string|max:100',
        'first_name'      => 'nullable|string|max:255',
        'last_name'       => 'nullable|string|max:255',
        'street'          => 'nullable|string|max:255',
        'house_number'    => 'nullable|string|max:50',
        'city'            => 'nullable|string|max:100',
        'country'         => 'nullable|string|max:100',
        'phone_number'    => 'nullable|string|max:20',
        'usertype'        => 'nullable|string|max:50',
        'latitude'        => 'nullable|numeric|between:-90,90',
        'longitude'       => 'nullable|numeric|between:-180,180',
        'device_token'    => 'nullable|string|max:255',
        'state'           => 'nullable|string|max:255',
    ])->validate();

    // Sync user data using updateOrCreate
    $user = User::updateOrCreate(
        ['email' => $validated['email']], 
        $validated                       
    );

    return response()->json([
        'success' => true,
        'message' => 'User data synchronized successfully.',
        'data' => $user,
    ]);
}



}
