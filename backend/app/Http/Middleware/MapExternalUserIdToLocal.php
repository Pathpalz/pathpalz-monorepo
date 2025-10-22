<?php

namespace App\Http\Middleware;

use Closure;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\DB;
use Illuminate\Support\Facades\Log;

class MapExternalUserIdToLocal
{
    
   public function handle(Request $request, Closure $next)
{
    Log::info('MapExternalUserIdToLocal middleware triggered');

    $externalUser = $request->user();

    if ($externalUser && is_object($externalUser) && isset($externalUser->id)) {
        $localUser = DB::table('users')->where('external_id', $externalUser->id)->first();

        if ($localUser) {
            $externalUser->id = $localUser->id;

            $request->setUserResolver(function () use ($externalUser) {
                return $externalUser;
            });

            Log::info('External user mapped to local user', [
                'external_id' => $externalUser->external_id ?? null,
                'local_id' => $localUser->id,
                'email' => $localUser->email,
            ]);
        } else {
            Log::warning('User not found locally for external_id', ['external_id' => $externalUser->id]);
            return response()->json(['error' => 'User not found locally'], 403);
        }
    } else {
        Log::warning('No external user found in request.');
    }

    return $next($request);
}

}
