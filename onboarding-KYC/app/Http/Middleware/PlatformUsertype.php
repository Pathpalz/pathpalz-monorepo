<?php

namespace App\Http\Middleware;

use Closure;
use Illuminate\Support\Facades\Auth;
use Illuminate\Http\Request;

class PlatformUsertype
{

    /**
     * Handle an incoming request.
     *
     * @param  \Illuminate\Http\Request  $request
     * @param  \Closure  $next
     * @return mixed
     */
   public function handle(Request $request, Closure $next)
{
    $user = Auth::user();

    if (!$user) {
        return response()->json(['error' => 'Unauthenticated'], 401);
    }

    $usertype = $user->usertype;

    // If usertype is array, check if it contains 'platform'
    if ((is_array($usertype) && in_array('platform', $usertype)) ||
        (!is_array($usertype) && $usertype === 'platform')) {
        return $next($request);
    }

    return response()->json(['error' => 'Unauthorized – Only platform users allowed'], 403);
}

}