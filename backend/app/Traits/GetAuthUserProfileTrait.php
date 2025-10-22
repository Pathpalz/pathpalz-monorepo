<?php

namespace App\Traits;

use App\Models\Wallet;
use Exception;
use Illuminate\Support\Facades\DB;
use Illuminate\Support\Facades\Http;
use Illuminate\Support\Facades\Log;
use Illuminate\Support\Str;
use Random\RandomException;

trait GetAuthUserProfileTrait
{

public function getAuthUserProfile($token): array
{
    $response = Http::withHeaders([
        'Authorization' => 'Bearer ' . $token
    ])->get('https://auth.pathpalz.com/api/user-details');

    if ($response->status() !== 200) {
        throw new \Exception('Authentication service returned an error: ' . $response->status());
    }

    $apiResponse = json_decode($response->body(), true);

    if (!isset($apiResponse['user']) || empty($apiResponse['user'])) {
        throw new \Exception('Failed to verify user profile. Missing user data.');
    }

    $userProfile = $apiResponse['user'];

    if (!isset($userProfile['id']) || !isset($userProfile['email'])) {
        throw new \Exception('User ID or Email is missing in the API response.');
    }

    // Normalize usertype
    $userProfile['usertype'] = is_array($userProfile['usertype'])
        ? ($userProfile['usertype'][0] ?? null)
        : $userProfile['usertype'];

    try {
        DB::transaction(function () use ($userProfile) {
            // Use updateOrInsert to avoid duplicate key issues
            DB::table('users')->updateOrInsert(
                ['id' => $userProfile['id']], 
                [
                    'first_name'   => $userProfile['first_name'],
                    'last_name'    => $userProfile['last_name'],
                    'street'       => $userProfile['street'],
                    'house_number' => $userProfile['house_number'],
                    'city'         => $userProfile['city'],
                    'state'        => $userProfile['state'],
                    'country'      => $userProfile['country'],
                    'phone_number' => $userProfile['phone_number'],
                    'usertype'     => $userProfile['usertype'],
                    'latitude'     => $userProfile['latitude'] ?? null,
                    'longitude'    => $userProfile['longitude'] ?? null,
                    'device_token' => $userProfile['device_token'] ?? null,
                    'email'        => $userProfile['email'],
                    'updated_at'   => now(),
                    'created_at'   => now()
                ]
            );

            // Prepare wallet only if user is newly created
            $existing = DB::table('users')->where('id', $userProfile['id'])->exists();
            if (!$existing) {
                $this->prepareUserWallet($userProfile);
            }
        });
    } catch (\Exception $e) {
        Log::error('Failed to process user data.', ['error' => $e->getMessage()]);
        throw new \Exception('Failed to process user data. Error: ' . $e->getMessage());
    }

    return $userProfile;
}



    /**
     * @throws RandomException
     */
    // public function prepareUserWallet($userProfile): void
    // {
    //     $walletAccountExists = false;
    //     do {
    //         $accountNumber = random_int(1000000000, 9999999999);
    //         if (str_contains($accountNumber, '0000')) {
    //             continue;
    //         }
    //         $walletAccountExists = DB::table('wallets')->where('account_number', $accountNumber)->exists();
    //     } while ($walletAccountExists || str_contains($accountNumber, '0000'));

    //     $reference = $this->getHashedToken(16);
    //     if (empty($userProfile['first_name']) || empty($userProfile['last_name'])) {
    //         $name = explode('@', $userProfile['email'])[0];
    //     } else {
    //         $name = $userProfile['first_name'] . ' ' . $userProfile['last_name'];
    //     }
    //     Wallet::query()->create([
    //         'slug' => Str::uuid(),
    //         'name' => $name.' Wallet',
    //         'reference' => 'ref'.$reference,
    //         'user_id' => $userProfile['id'],
    //         'balance' => 0,
    //         'account_number' => $accountNumber
    //     ]);
    // }
    
    
    public function prepareUserWallet($userProfile): void
{
    // Construct expected wallet name
    if (empty($userProfile['first_name']) || empty($userProfile['last_name'])) {
        $name = explode('@', $userProfile['email'])[0];
    } else {
        $name = $userProfile['first_name'] . ' ' . $userProfile['last_name'];
    }

    $walletName = $name . ' Wallet';

    // Check if wallet already exists for this user or wallet name
    $existingWallet = DB::table('wallets')
        ->where('user_id', $userProfile['id'])
        ->orWhere('name', $walletName)
        ->first();

    if ($existingWallet) {
        Log::info('Wallet already exists. Skipping creation.', [
            'user_id' => $userProfile['id'],
            'wallet_name' => $walletName
        ]);
        return;
    }

    // Generate unique account number
    do {
        $accountNumber = random_int(1000000000, 9999999999);
    } while (
        str_contains((string) $accountNumber, '0000') ||
        DB::table('wallets')->where('account_number', $accountNumber)->exists()
    );

    $reference = $this->getHashedToken(16);

    Wallet::query()->create([
        'slug'           => Str::uuid(),
        'name'           => $walletName,
        'reference'      => 'ref' . $reference,
        'user_id'        => $userProfile['id'],
        'balance'        => 0,
        'account_number' => $accountNumber,
        'created_at'     => now(),
        'updated_at'     => now()
    ]);
}

    
//     public function prepareUserWallet($userProfile): void
// {
//     // Get the actual local user ID using external_id
//     $userId = DB::table('users')
//         ->where('external_id', $userProfile['id'])
//         ->value('id');

//     if (!$userId) {
//         Log::error('prepareUserWallet: Could not find local user with external_id: ' . $userProfile['id']);
//         return;
//     }

//     $walletAccountExists = false;
//     do {
//         $accountNumber = random_int(1000000000, 9999999999);
//         if (str_contains((string)$accountNumber, '0000')) {
//             continue;
//         }
//         $walletAccountExists = DB::table('wallets')->where('account_number', $accountNumber)->exists();
//     } while ($walletAccountExists || str_contains((string)$accountNumber, '0000'));

//     $reference = $this->getHashedToken(16);

//     if (empty($userProfile['first_name']) || empty($userProfile['last_name'])) {
//         $name = explode('@', $userProfile['email'])[0];
//     } else {
//         $name = $userProfile['first_name'] . ' ' . $userProfile['last_name'];
//     }

//     Wallet::create([
//         'slug'           => Str::uuid(),
//         'name'           => $name . ' Wallet',
//         'reference'      => 'ref' . $reference,
//         'user_id'        => $userId, // ✅ use correct internal ID
//         'balance'        => 0,
//         'account_number' => $accountNumber
//     ]);
// }


    public function getHashedToken($length = 25): string
    {
        $token = "";
        $max   = strlen(static::getPool());
        for ($i = 0; $i < $length; $i++) {
            $token .= static::getPool()[static::secureCrypt(0, $max)];
        }

        return $token;
    }

    private static function secureCrypt($min, $max): int
    {
        $range = $max - $min;

        if ($range < 0) {
            return $min; // not so random...
        }

        $log    = log($range, 2);
        $bytes  = (int) ($log / 8) + 1; // length in bytes
        $bits   = (int) $log + 1; // length in bits
        $filter = (int) (1 << $bits) - 1; // set all lower bits to 1
        do {
            $rnd = hexdec(bin2hex(openssl_random_pseudo_bytes($bytes)));
            $rnd = $rnd & $filter; // discard irrelevant bits
        } while ($rnd >= $range);

        return $min + $rnd;
    }

    private static function getPool($type = 'alnum'): string
    {
        switch ($type) {
            case 'alnum':
                $pool = '0123456789abcdefghijklmnopqrstuvwxyzABCDEFGHIJKLMNOPQRSTUVWXYZ';
                break;
            case 'alpha':
                $pool = 'abcdefghijklmnopqrstuvwxyzABCDEFGHIJKLMNOPQRSTUVWXYZ';
                break;
            case 'hexdec':
                $pool = '0123456789abcdef';
                break;
            case 'numeric':
                $pool = '0123456789';
                break;
            case 'nozero':
                $pool = '123456789';
                break;
            case 'distinct':
                $pool = '2345679ACDEFHJKLMNPRSTUVWXYZ';
                break;
            default:
                $pool = (string) $type;
                break;
        }

        return $pool;
    }
}

