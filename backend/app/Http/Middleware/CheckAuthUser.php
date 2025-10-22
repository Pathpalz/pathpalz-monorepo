<?php

namespace App\Http\Middleware;

use App\Traits\GetAuthUserProfileTrait;
use Closure;
use Exception;
use Illuminate\Http\Request;

class CheckAuthUser
{
    use GetAuthUserProfileTrait;

    /**
     * Handle an incoming request.
     *
     * @throws Exception
     */
    public function handle(Request $request, Closure $next, string $user_type)
    {
        $token = $request->bearerToken();
        if ($token) {
            $userProfile = $this->getAuthUserProfile($token);
            if ($user_type !== 'all' && $userProfile['usertype'] !== $user_type) {
                $errorMessage = "User is not authorized to perform this action.";
                if ($user_type === 'platform') {
                    $errorMessage .= " Only platform users are allowed";
                }
                return response()->json(['error' => $errorMessage], 403);
            }
            $request->merge(['user' => $userProfile]);
        } else {
            return response()->json(['error' => 'Authorization token is missing.'], 401);
        }
        return $next($request);
    }
}
