<?php

namespace App\Http\Controllers\API;

use App\Http\Controllers\Controller;
use Illuminate\Http\Request;
use App\Services\DriverAssignmentService;
use Log;


class DriverController extends Controller
{
    protected $driverAssignmentService;

    public function __construct(DriverAssignmentService $driverAssignmentService)
    {
        $this->driverAssignmentService = $driverAssignmentService;
    }
    
   public function claimDelivery(Request $request)
{
    $request->validate([
        'delivery_id' => 'required|exists:deliveries,id'
    ]);

    try {
        $token = $request->header('Authorization');
        Log::info('Authorization token received:', ['token' => $token]);

        $result = $this->driverAssignmentService->claimDelivery($request->delivery_id, $token);

        return response()->json($result, 200);

    } catch (\Exception $e) {
        Log::error('Delivery claim failed.', ['error' => $e->getMessage()]);
        return response()->json(['success' => false, 'message' => $e->getMessage()], 500);
    }
}


public function getDeliveriesByStatus(Request $request)
{
    $request->validate([
        'status' => 'required|string'
    ]);

    try {
        $token = $request->header('Authorization');

        $result = $this->driverAssignmentService->getDriverDeliveriesByStatus($token, $request->status);

        return response()->json($result, 200);

    } catch (\Exception $e) {
        Log::error('Fetching deliveries by status failed.', ['error' => $e->getMessage()]);
        return response()->json(['success' => false, 'message' => $e->getMessage()], 400);
    }
}


public function sendDeliveryRequest(Request $request, $storeId) 
{
    $token = $request->header('Authorization');
    $productIds = $request->input('product_id');

    if (!$productIds || !is_array($productIds) || empty($storeId)) {
        return response()->json(['success' => false, 'message' => 'Product IDs and Store ID are required.'], 400);
    }

    $response = $this->driverAssignmentService->sendDeliveryRequest($token, $storeId, $productIds);

    return response()->json($response);
}

    
    public function sendDeliveryToDriver(Request $request, $driver_id)
    {

        try {
            $token = $request->header('Authorization');
            $result = $this->driverAssignmentService->sendDeliveryToDriver($token, $driver_id);

            return response()->json($result, 200);

        } catch (\Exception $e) {
            Log::error('Send to specific driver failed.', ['error' => $e->getMessage()]);
            return response()->json(['success' => false, 'message' => $e->getMessage()], 500);
        }
    }

    public function getAvailableDeliveries(Request $request)
    {
        
        try {
            $token = $request->header('Authorization');

            $deliveries = $this->driverAssignmentService->getAvailableDeliveries($token);

            return response()->json([
                'success' => true,
                'message' => 'Available deliveries fetched.',
                'data' => $deliveries
            ], 200);

        } catch (\Exception $e) {
            Log::error('Fetch deliveries failed.', ['error' => $e->getMessage()]);
            return response()->json(['success' => false, 'message' => 'Failed to fetch deliveries.'], 500);
        }
    }

    public function respondToDelivery(Request $request)
    {
        $token = $request->header('Authorization');

        $response = $this->driverAssignmentService->respondToDelivery($request, $token);

        return response()->json($response);
    }

    public function updateDeliveryTracking(Request $request)
    {
        $token = $request->header('Authorization');

        $response = $this->driverAssignmentService->updateDeliveryTracking($request, $token);

        return response()->json($response);
    }


    /**
     * Get a storefront with its assigned drivers.
     */
    public function getStorefrontWithDrivers(Request $request, $storefrontId)
    {
        $token = $request->bearerToken(); 
        $response = $this->driverAssignmentService->getStorefrontWithDrivers($storefrontId, $token);

        return response()->json($response);
    }

    /**
     * Get a driver with the storefronts they are assigned to.
     */
    public function getDriverWithStorefronts(Request $request)
    {
        $token = $request->bearerToken(); 
        $response = $this->driverAssignmentService->getDriverWithStorefronts($token);

        return response()->json($response);
    }
}
