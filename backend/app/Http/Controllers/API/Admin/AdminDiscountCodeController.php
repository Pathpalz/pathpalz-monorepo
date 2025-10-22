<?php

namespace App\Http\Controllers\API\Admin;

use App\Http\Controllers\Controller;
use App\Http\Requests\ListDiscountCodeRequest;
use App\Http\Requests\StoreDiscountCodeRequest;
use App\Http\Requests\UpdateDiscountCodeRequest;
use App\Models\DiscountCode;
use App\Services\DiscountCodeService;
use Illuminate\Http\JsonResponse;

class AdminDiscountCodeController extends Controller
{
    public function __construct(protected DiscountCodeService $discountCodeService)
    {}

    public function index(ListDiscountCodeRequest $request): JsonResponse
    {
        return response()->json($this->discountCodeService->getAll($request));
    }

    public function store(StoreDiscountCodeRequest $request): JsonResponse
    {
        try {
           $discountCode = $this->discountCodeService->create($request);
            return response()->json(['message' => "Discount code created successfully", 'data' => $discountCode], 201);
        } catch (\Exception $e) {
            return response()->json(['error' => $e->getMessage()], 422);
        }
    }

    public function show($slug): JsonResponse
    {
        $discountCode = $this->discountCodeService->findByIdOrUuid($slug);
        if (!$discountCode) {
            return response()->json(['message' => 'Discount code not found.'], 404);
        }

        return response()->json(['discount_code' => $discountCode]);
    }

    public function update(UpdateDiscountCodeRequest $request, DiscountCode $discountCode): JsonResponse
    {
        try {
            $discountCode = $this->discountCodeService->update($request, $discountCode);
            return response()->json(['message' => "Discount code updated successfully", 'data' => $discountCode]);
        } catch (\Exception $e) {
            return response()->json(['error' => $e->getMessage()], 422);
        }
    }

    public function destroy(string $slug): JsonResponse
    {
        $discountCode = $this->discountCodeService->findByIdOrUuid($slug);
        if (!$discountCode) {
            return response()->json(['message' => 'Discount code not found.'], 404);
        }

        $this->discountCodeService->delete($discountCode);
        return response()->json(['message' => "Discount code deleted successfully"]);
    }
}
