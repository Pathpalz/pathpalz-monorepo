<?php

namespace App\Http\Controllers\API\Admin;

use App\Http\Controllers\Controller;
use App\Models\ProductSetting;
use Illuminate\Http\JsonResponse;
use Illuminate\Http\Request;

class AdminProductSettingController extends Controller
{
    public function index(): JsonResponse
    {
        $setting = ProductSetting::query()->first();
        if (!$setting) {
            ProductSetting::query()->create([
                'local_delivery_estimate_from' => 0,
                'local_delivery_estimate_to' => 0,
                'global_delivery_estimate_from' => 0,
                'global_delivery_estimate_to' => 0,
            ]);
        }
        return response()->json($setting);
    }

    public function update(Request $request): JsonResponse
    {
        $request->validate([
           'local_delivery_estimate_from' => 'required|numeric|min:0',
           'local_delivery_estimate_to' => 'required|numeric|min:0',
           'global_delivery_estimate_from' => 'required|numeric|min:0',
           'global_delivery_estimate_to' => 'required|numeric|min:0',
        ]);
        $setting = ProductSetting::query()->first();
        $setting->update([
            'local_delivery_estimate_from' => $request->local_delivery_estimate_from,
            'local_delivery_estimate_to' => $request->local_delivery_estimate_to,
            'global_delivery_estimate_from' => $request->global_delivery_estimate_from,
            'global_delivery_estimate_to' => $request->global_delivery_estimate_to,
            'last_updated_by' => $request->user['id'],
        ]);
        return response()->json(['message' => 'Product settings updated', 'data' => $setting]);
    }
}
