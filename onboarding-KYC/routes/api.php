<?php

use Illuminate\Http\Request;
use Illuminate\Support\Facades\Route;
use App\Http\Controllers\API\AuthController;
use App\Http\Controllers\API\PlatformController;
use App\Http\Controllers\API\ForgotpasswordController;

/*
|--------------------------------------------------------------------------
| API Routes
|--------------------------------------------------------------------------
|
| Here is where you can register API routes for your application. These
| routes are loaded by the RouteServiceProvider within a group which
| is assigned the "api" middleware group. Enjoy building your API!
|
*/

// Public Routes
Route::post('/register', [AuthController::class, 'register']);
Route::post('/login', [AuthController::class, 'attemptLogin']);
Route::post('/login/otp', [AuthController::class, 'login']);
Route::post('/refresh-token', [AuthController::class, 'refresh']);
Route::post('/forgot-password', [ForgotpasswordController::class, 'forgotPassword']);
Route::post('/reset-password', [ForgotpasswordController::class, 'resetPassword']);
Route::post('/platform/register', [PlatformController::class, 'platformRegister']);


// Protected Routes
Route::middleware('jwt.auth')->group(function () {
    Route::post('/user/profile', [AuthController::class, 'updateProfile']);
    Route::post('/user/kyc', [AuthController::class, 'updateKYC']);
    Route::post('/driver/kyc', [AuthController::class, 'updateDriverKYC']);
    Route::get('/user-details', [AuthController::class, 'getUserDetails']);
    Route::put('/user/update-usertype', [AuthController::class, 'updateUsertype']);
    Route::get('/logout', [AuthController::class, 'logout']);
});

Route::middleware('platform.usertype')->group(function () {
    Route::get('/users-with-kyc', [PlatformController::class, 'getAllUsersWithKyc']);
    Route::put('/kyc/status/{userId}', [PlatformController::class, 'updateStatus']);
    Route::get('/users/{identifier}', [PlatformController::class, 'getUserByIdOrEmail']);
    Route::post('/admin/status', [PlatformController::class, 'statusUpdate']); 
    Route::post('/kyc/remind', [PlatformController::class, 'remindIncompleteKyc']);
    
});
