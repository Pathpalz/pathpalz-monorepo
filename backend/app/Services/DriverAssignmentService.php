<?php

namespace App\Services;

use App\Models\Storefront;
use Illuminate\Support\Facades\DB;
use Illuminate\Support\Facades\Log;
use App\Traits\GetAuthUserProfileTrait;
use App\Models\User;
use App\Models\Order;
use App\Models\OrderItem;
use App\Traits\DBQueryTrait;
use App\Models\Delivery;
use App\Mail\DeliveryNotificationMail;
use Mail;
use App\Models\Product;


class DriverAssignmentService
{
    use GetAuthUserProfileTrait;
    use DBQueryTrait;




// public function sendDeliveryRequest($token, $storeId, array $productIds)
// {
//     try {
//         $user = $this->getAuthUserProfile($token);
//         Log::info('Authenticated Business ID:', ['id' => $user['id']]);
        
//         Log::info('Requested Product IDs:', $productIds);


//         if (!$user || !isset($user['id'])) {
//             Log::error('Authentication failed or user profile missing.', ['token' => $token]);
//             return ['success' => false, 'message' => 'Unauthorized access.'];
//         }

//         // Get the storefront for the authenticated business user
//         $store = Storefront::where('business_id', $user['id'])->where('id', $storeId)->first();
//         if (!$store || !isset($store->id, $store->city, $store->state, $store->latitude, $store->longitude)) {
//             return ['success' => false, 'message' => 'Invalid storefront profile or missing location data.'];
//         }

//     $productIds = array_map('intval', $productIds); 
        
//         $validProductIds = DB::table('products')
//             ->select('id')
//             ->whereIn('id', $productIds)
//             ->where('business_id', $user['id'])
//             ->pluck('id')
//             ->toArray();
            
//         $validProductIds = array_map('intval', $validProductIds);

//             Log::debug('Product Validation Debug', [
//                 'requested' => $productIds,
//                 'valid' => $validProductIds,
//                 'business_id' => $user['id'],
//             ]);
            
//             $invalidProductIds = array_diff($productIds, $validProductIds);
//             if (!empty($invalidProductIds)) {
//                 return [
//                     'success' => false,
//                     'message' => 'Some product IDs do not belong to your business.',
//                     'invalid_ids' => array_values($invalidProductIds) // Include for clarity
//                 ];
//             }

//         // Ensure the product has been ordered (order_items)
//         $orderedProductIds = OrderItem::whereIn('order_items.product_id', $productIds)
//             ->join('products', 'order_items.product_id', '=', 'products.id')
//             ->where('products.business_id', $user['id'])
//             ->pluck('order_items.product_id')
//             ->toArray();

//         $notOrdered = array_diff($productIds, $orderedProductIds);
//         if (!empty($notOrdered)) {
//             return ['success' => false, 'message' => 'Some products have not been ordered under your business.'];
//         }

//         // Get drivers in the same city/state
//         $drivers = User::where('usertype', 'driver')
//             ->whereRaw('LOWER(city) = ?', [strtolower($store->city)])
//             ->whereRaw('LOWER(state) = ?', [strtolower($store->state)])
//             ->get();
            
            
//             Log::debug('Eligible drivers found', [
//                 'count' => $drivers->count(),
//                 'driver_ids' => $drivers->pluck('id'),
//                 'store_city' => $store->city,
//                 'store_state' => $store->state
//             ]);


//         if ($drivers->isEmpty()) {
//             return ['success' => false, 'message' => 'No available drivers in your area.'];
//         }

//         // Create delivery request
//       $delivery = Delivery::create([
//             'storefront_id' => $storeId,
//             'status' => 'pending',
//             'product_id' => json_encode($productIds), 
//             'current_latitude' => $store->latitude,
//             'current_longitude' => $store->longitude,
//         ]);

//         Log::info('Delivery created.', ['delivery_id' => $delivery->id]);
//         $products = Product::whereIn('id', $validProductIds)->get();

//             if ($products->isEmpty()) {
//                 return ['success' => false, 'message' => 'No products found for the provided IDs.'];
//             }
//                 $productDetails = $products->map(function ($product) {
//                     return [
//                         'product_id' => $product->id,
//                         'name' => $product->name,
//                         'price' => $product->price,
//                         'sku' => $product->sku,
//                         'image' => $product->image_url ?? null,
//                     ];
//                 });

//         // Notify drivers
//         foreach ($drivers as $driver) {
//             try {
//                 if (!isset($driver->latitude, $driver->longitude)) {
//                     continue;
//                 }

//                 $distance = $this->calculateDistance(
//                     $store->latitude, $store->longitude, 
//                     $driver->latitude, $driver->longitude
//                 );

//                 if (!empty($driver->device_token)) {
//                     NotificationHelper::sendPushNotification(
//                         $driver->device_token,
//                         'New Delivery Request',
//                         'A delivery request is available in your city.',
//                         ['delivery_id' => $delivery->id, 'products' => $productDetails]
//                     );
//                 } else {
//                     Mail::to($driver->email)->send(new DeliveryNotificationMail($delivery, $driver));
//                 }
//             } catch (\Exception $ex) {
//                 Log::error('Failed to notify driver.', [
//                     'driver_id' => $driver->id,
//                     'error' => $ex->getMessage()
//                 ]);
//             }
//         }


//       return [
//             'success' => true,
//             'message' => 'Delivery request sent to drivers.',
//             'delivery_id' => $delivery->id,
//             'products' => $productDetails->toArray()
//         ];

//     } catch (\Exception $e) {
//         Log::error('Delivery request error', [
//             'error' => $e->getMessage(),
//             'trace' => $e->getTraceAsString()
//         ]);

//         return ['success' => false, 'message' => 'Failed to send delivery request.'];
//     }
// }


public function sendDeliveryRequest($token, $storeId, array $productIds)
{
    try {
        $user = $this->getAuthUserProfile($token);
        Log::info('Authenticated Business ID:', ['id' => $user['id']]);
        Log::info('Requested Product IDs:', $productIds);

        if (!$user || !isset($user['id'])) {
            Log::error('Authentication failed or user profile missing.', ['token' => $token]);
            return ['success' => false, 'message' => 'Unauthorized access.'];
        }

        $store = Storefront::where('business_id', $user['id'])->where('id', $storeId)->first();
        if (!$store || !isset($store->id, $store->city, $store->state, $store->latitude, $store->longitude)) {
            return ['success' => false, 'message' => 'Invalid storefront profile or missing location data.'];
        }

        $productIds = array_map('intval', $productIds); 
        $validProductIds = DB::table('products')
            ->select('id')
            ->whereIn('id', $productIds)
            ->where('business_id', $user['id'])
            ->pluck('id')
            ->toArray();
        $validProductIds = array_map('intval', $validProductIds);

        Log::debug('Product Validation Debug', [
            'requested' => $productIds,
            'valid' => $validProductIds,
            'business_id' => $user['id'],
        ]);

        $invalidProductIds = array_diff($productIds, $validProductIds);
        if (!empty($invalidProductIds)) {
            return [
                'success' => false,
                'message' => 'Some product IDs do not belong to your business.',
                'invalid_ids' => array_values($invalidProductIds)
            ];
        }

        $orderedProductIds = OrderItem::whereIn('order_items.product_id', $productIds)
            ->join('products', 'order_items.product_id', '=', 'products.id')
            ->where('products.business_id', $user['id'])
            ->pluck('order_items.product_id')
            ->toArray();

        $notOrdered = array_diff($productIds, $orderedProductIds);
        if (!empty($notOrdered)) {
            return ['success' => false, 'message' => 'Some products have not been ordered under your business.'];
        }

        $drivers = User::where('usertype', 'driver')
            ->whereRaw('LOWER(city) = ?', [strtolower($store->city)])
            ->whereRaw('LOWER(state) = ?', [strtolower($store->state)])
            ->get();

        Log::debug('Eligible drivers found', [
            'count' => $drivers->count(),
            'driver_ids' => $drivers->pluck('id'),
            'store_city' => $store->city,
            'store_state' => $store->state
        ]);

        if ($drivers->isEmpty()) {
            return ['success' => false, 'message' => 'No available drivers in your area.'];
        }

        $delivery = Delivery::create([
            'storefront_id' => $storeId,
            'status' => 'pending',
            'product_id' => json_encode($productIds), 
            'current_latitude' => $store->latitude,
            'current_longitude' => $store->longitude,
        ]);

        Log::info('Delivery created.', ['delivery_id' => $delivery->id]);

        $products = Product::whereIn('id', $validProductIds)->get();
        if ($products->isEmpty()) {
            return ['success' => false, 'message' => 'No products found for the provided IDs.'];
        }

        $productDetails = $products->map(function ($product) {
            return [
                'product_id' => $product->id,
                'name' => $product->name,
                'price' => $product->price,
                'sku' => $product->sku,
                'image' => $product->image_url ?? null,
            ];
        });

        $emailedDrivers = [];

        foreach ($drivers as $driver) {
            try {
                if (!isset($driver->latitude, $driver->longitude)) {
                    continue;
                }

                $distance = $this->calculateDistance(
                    $store->latitude, $store->longitude, 
                    $driver->latitude, $driver->longitude
                );

                if (!empty($driver->device_token)) {
                    NotificationHelper::sendPushNotification(
                        $driver->device_token,
                        'New Delivery Request',
                        'A delivery request is available in your city.',
                        ['delivery_id' => $delivery->id, 'products' => $productDetails]
                    );
                } else {
                    Mail::to($driver->email)->send(new DeliveryNotificationMail($delivery, $driver));
                    $emailedDrivers[] = $driver->email;
                }

            } catch (\Exception $ex) {
                Log::error('Failed to notify driver.', [
                    'driver_id' => $driver->id,
                    'email' => $driver->email,
                    'error' => $ex->getMessage()
                ]);
            }
        }

        if (!empty($emailedDrivers)) {
            Log::info('Emails successfully sent to drivers:', ['emails' => $emailedDrivers]);
        }

        return [
            'success' => true,
            'message' => 'Delivery request sent to drivers.',
            'delivery_id' => $delivery->id,
            'products' => $productDetails->toArray()
        ];

    } catch (\Exception $e) {
        Log::error('Delivery request error', [
            'error' => $e->getMessage(),
            'trace' => $e->getTraceAsString()
        ]);
        

        return ['success' => false, 'message' => 'Failed to send delivery request.'];
    }
}



public function claimDelivery($deliveryId, $token)
{
    $user = $this->getAuthUserProfile($token);
    $delivery = Delivery::where('id', $deliveryId)->where('status', 'pending')->first();

    if (!$delivery) {
        throw new \Exception('Delivery not found or already claimed.');
    }

    // Assign delivery to driver and update status
    $delivery->driver_id = $user['id'];
    $delivery->status = 'accepted';
    $delivery->driver_latitude = $user['latitude'];
    $delivery->driver_longitude = $user['longitude']; 
    $delivery->save();

    Log::info('Delivery claimed by driver.', [
        'delivery_id' => $delivery->id,
        'driver_id' => $user['id']
    ]);

    return [
        'success' => true,
        'message' => 'Delivery successfully claimed.',
        'delivery_id' => $delivery->id
    ];
}

public function getDriverDeliveriesByStatus($token, $status)
{
    $user = $this->getAuthUserProfile($token);


    $status = strtolower($status);
    $validStatuses = ['accepted', 'rejected', 'delivered', 'order_received_from_seller', 'pending'];

    if (!in_array($status, $validStatuses)) {
        throw new \Exception('Invalid status provided.');
    }

    $deliveries = Delivery::with(['storefront', 'driver'])
        ->where('driver_id', $user['id'])
        ->where('status', $status)
        ->orderBy('created_at', 'desc')
        ->get();

    return [
        'success' => true,
        'deliveries' => $deliveries
    ];
}




public function sendDeliveryToDriver($token, $driverId)
    {
        $user = $this->getAuthUserProfile($token);
        $store = Storefront::where('business_id', $user['id'])->first();

        if (!$store || !$store->city || !$store->state || !$store->latitude || !$store->longitude) {
            throw new \Exception('Invalid storefront or missing location data.');
        }

        $driver = User::where('id', $driverId)->where('usertype', 'driver')->first();

        if (!$driver) {
            throw new \Exception('Driver not found.');
        }

        $delivery = Delivery::create([
            'storefront_id' => $store->id,
            'driver_id' => $driverId,
            'status' => 'pending',
            'current_latitude' => $store->latitude,
            'current_longitude' => $store->longitude
        ]);

        Log::info('Delivery created for specific driver.', ['delivery_id' => $delivery->id, 'driver_id' => $driver->id]);

        try {
            if ($driver->device_token) {
                NotificationHelper::sendPushNotification(
                    $driver->device_token,
                    'New Delivery Request',
                    'You have a new delivery request.',
                    ['delivery_id' => $delivery->id]
                );
            } else {
                Mail::to($driver->email)->send(new DeliveryNotificationMail($delivery));
            }
        } catch (\Exception $e) {
            Log::error('Notification failed.', ['driver_id' => $driver->id, 'error' => $e->getMessage()]);
        }

        return [
            'success' => true,
            'message' => 'Delivery request sent to driver.',
            'delivery_id' => $delivery->id
        ];
    }
    
    
    //  public function getAvailableDeliveries($token)
    // {
    //     $user = $this->getAuthUserProfile($token);
    //     $deliveries = Delivery::where('status', 'pending')->orderBy('created_at', 'desc')->get();

    //     return $deliveries->map(function ($delivery) {
    //         return [
    //             'delivery_id' => $delivery->id,
    //             'current_latitude' => $delivery->latitude,
    //             'current_longitude' => $delivery->longitude,
    //             'status' => $delivery->status,
    //             'created_at' => $delivery->created_at->toDateTimeString()
    //         ];
    //     });
    // }
    
    
    
public function getAvailableDeliveries($token)
{
    try {
        // Get user profile
        $user = $this->getAuthUserProfile($token);

        // Get deliveries and associated products
        $deliveries = DB::table('deliveries')
            ->where('deliveries.status', 'pending')
            ->orderBy('deliveries.created_at', 'desc')
            ->get();

        if ($deliveries->isEmpty()) {
            return [
                'success' => false,
                'message' => 'No pending deliveries found.'
            ];
        }

        // Prepare the result to return
        $result = $deliveries->map(function ($delivery) {
            // Check if product_id is not null and properly formatted
            if (is_null($delivery->product_id) || empty($delivery->product_id)) {
                return null;  
            }

            // Handle the case where products are an array in the product_id field (e.g., [1, 2])
            $productIds = json_decode($delivery->product_id);

            // Check if json_decode failed or if it's empty
            if (json_last_error() !== JSON_ERROR_NONE || empty($productIds)) {
                return null;  
            }

            // Fetch products for each delivery
            $products = DB::table('products')
                ->whereIn('id', $productIds)
                ->get();

            // Check if there are no products found
            if ($products->isEmpty()) {
                return null; 
            }

            // Prepare product details
            $productDetails = $products->map(function ($product) {
                return [
                    'product_id' => (string) $product->id,
                    'name' => $product->name,
                    'price' => number_format($product->price, 2),
                    'sku' => $product->sku,
                ];
            });

            return [
                'delivery_id' => $delivery->id,
                'storefront_id' => $delivery->storefront_id,
                'driver_id' => $delivery->driver_id,
               // 'order_id' => $delivery->order_id,
                'status' => $delivery->status,
                'current_latitude' => $delivery->current_latitude,
                'current_longitude' => $delivery->current_longitude,
                'driver_latitude' => $delivery->driver_latitude,
                'driver_longitude' => $delivery->driver_longitude,
                'created_at' => $delivery->created_at,
                'updated_at' => $delivery->updated_at,
                'products' => $productDetails,
            ];
        })->filter();  // Remove any null entries in the result

        if ($result->isEmpty()) {
            return [
                'success' => false,
                'message' => 'No valid pending deliveries found.'
            ];
        }

        return [
            'success' => true,
            'message' => 'Available deliveries fetched.',
            'data' => $result
        ];

    } catch (\Exception $e) {
        // Log the error for debugging
        \Log::error('Failed to fetch deliveries: ' . $e->getMessage());

        return [
            'success' => false,
            'message' => 'Failed to fetch deliveries.',
            'error' => $e->getMessage(),
        ];
    }
}



/**
 * Calculates distance in kilometers using the Haversine formula
 */
private function calculateDistance($lat1, $lon1, $lat2, $lon2)
{
    $earthRadius = 6371; // km
    $latDelta = deg2rad($lat2 - $lat1);
    $lonDelta = deg2rad($lon2 - $lon1);

    $a = sin($latDelta / 2) * sin($latDelta / 2) +
         cos(deg2rad($lat1)) * cos(deg2rad($lat2)) *
         sin($lonDelta / 2) * sin($lonDelta / 2);

    $c = 2 * atan2(sqrt($a), sqrt(1 - $a));
    return $earthRadius * $c;
}


    

    public function respondToDelivery($request, $token)
    {
        try {
            $user = $this->getAuthUserProfile($token);

            if ($user['usertype'] !== 'driver') {
                return ['success' => false, 'message' => 'Only drivers can respond to deliveries.'];
            }

            $validated = $request->validate([
                'delivery_id' => 'required|exists:deliveries,id',
                'action' => 'required|in:accept,reject'
            ]);

            $delivery = Delivery::find($validated['delivery_id']);

            if ($delivery->status !== 'pending') {
                return ['success' => false, 'message' => 'Delivery has already been accepted.'];
            }

            if ($validated['action'] === 'accept') {
                $delivery->update([
                    'driver_id' => $user['id'],
                    'status' => 'accepted',
                    'driver_latitude' => $user['latitude'],
                    'driver_longitude' => $user['longitude'],
                ]);

                return ['success' => true, 'message' => 'Delivery accepted.'];
            }

            return ['success' => true, 'message' => 'Delivery rejected.'];
        } catch (\Exception $e) {
            Log::error('Error responding to delivery.', ['error' => $e->getMessage()]);
            return ['success' => false, 'message' => 'Failed to respond to delivery.'];
        }
    }

    public function updateDeliveryTracking($request, $token)
    {
        try {
            $user = $this->getAuthUserProfile($token);

            if ($user['usertype'] !== 'driver') {
                return ['success' => false, 'message' => 'Only drivers can update tracking.'];
            }

            $validated = $request->validate([
                'delivery_id' => 'required|exists:deliveries,id',
                'status' => 'required|in:accepted,order_received_from_seller,delivered',
                'latitude' => 'required|numeric',
                'longitude' => 'required|numeric',
            ]);

            $delivery = Delivery::where('id', $validated['delivery_id'])
                ->where('driver_id', $user['id'])
                ->first();

            if (!$delivery) {
                return ['success' => false, 'message' => 'You are not assigned to this delivery.'];
            }

            $delivery->update([
                'status' => $validated['status'],
                'current_latitude' => $validated['latitude'],
                'current_longitude' => $validated['longitude'],
            ]);

            return ['success' => true, 'message' => 'Tracking updated.'];
        } catch (\Exception $e) {
            Log::error('Error updating delivery tracking.', ['error' => $e->getMessage()]);
            return ['success' => false, 'message' => 'Failed to update tracking.'];
        }
    }



    
    public function getStorefrontWithDrivers($storefrontId, $token)
{
    try {
        // Fetch authenticated user profile
        $userProfile = $this->getAuthUserProfile($token);

        // Ensure user is authorized (optional)
        if ($userProfile['usertype'] !== 'driver') {
            Log::warning('Unauthorized access attempt by non-driver.', [
                'userID' => $userProfile['id'],
                'usertype' => $userProfile['usertype'],
            ]);
            return ['error' => 'Unauthorized access'];
        }

        // Retrieve storefront and its assigned drivers
        $storefront = Storefront::with('drivers')->findOrFail($storefrontId);

        Log::info('Fetched storefront with drivers.', [
            'storefrontID' => $storefrontId,
            'drivers' => $storefront->drivers->pluck('id'),
        ]);

        return ['storefront' => $storefront];
    } catch (\Exception $e) {
        Log::error('Error fetching storefront with drivers.', [
            'storefrontID' => $storefrontId,
            'error' => $e->getMessage(),
        ]);
        return ['error' => 'Error fetching storefront data'];
    }
}

public function getDriverWithStorefronts($token)
{
    try {
        // Fetch authenticated user profile
        $userProfile = $this->getAuthUserProfile($token);

        $driverId = $userProfile['id'];

        // Retrieve driver with assigned storefronts
        $driver = User::with('storefrontss')->where('usertype', 'driver')->findOrFail($driverId);

        Log::info('Fetched driver with storefronts.', [
            'driverID' => $driverId,
            'storefronts' => $driver->storefronts->pluck('id'),
        ]);

        return ['driver' => $driver];
    } catch (\Exception $e) {
        Log::error('Error fetching driver with storefronts.', [
            'error' => $e->getMessage(),
        ]);
        return ['error' => 'Error fetching driver data'];
    }
}

}
