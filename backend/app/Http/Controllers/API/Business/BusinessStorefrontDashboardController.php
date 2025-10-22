<?php

namespace App\Http\Controllers\API\Business;

use App\Http\Controllers\Controller;
use Illuminate\Http\JsonResponse;
use Illuminate\Http\Request;

class BusinessStorefrontDashboardController extends Controller
{
    public function statistics(Request $request): JsonResponse
    {
        $request->validate([
            'start_date' => 'nullable|sometimes|date',
            'end_date' => 'nullable|sometimes|date|after_or_equal:start_date',
        ]);

        return response()->json([]);
    }

    public function orderSummaryStats(Request $request): JsonResponse
    {
        $request->validate([
            'start_date' => 'nullable|sometimes|date',
            'end_date' => 'nullable|sometimes|date|after_or_equal:start_date',
        ]);

        return response()->json([]);
    }

    public function inventoryAndTopSellingItemsStats(Request $request): JsonResponse
    {
        $request->validate([
            'start_date' => 'nullable|sometimes|date',
            'end_date' => 'nullable|sometimes|date|after_or_equal:start_date',
        ]);

        return response()->json([]);
    }
}
