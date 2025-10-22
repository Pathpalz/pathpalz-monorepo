<?php

namespace App\Http\Controllers\API;

use App\Http\Controllers\Controller;
use App\Services\BusinessCardService;
use Illuminate\Http\JsonResponse;
use Illuminate\Http\Request;


class BusinessCardController extends Controller
{
    protected $businessCardService;

    public function __construct(BusinessCardService $businessCardService)
    {
        $this->businessCardService = $businessCardService;
    }

    
    public function createBusinessCard(StoreBusinessCardRequest $request, $storeId): JsonResponse
{
    // Retrieve validated data
    $data = $request->validated();

    // Create the business card using the service
    $result = $this->businessCardService->createBusinessCard($data, $storeId);

    // Return a successful JSON response
    return response()->json([
        'business_card' => $result['business_card'],
        'business_card_logo_url' => Storage::url($result['business_card']->business_card_logo),
        'image_url' => Storage::url($result['business_card']->image),
        'user' => $result['user'],
    ], 201);
}




// Update Business Card
    public function updateBusinessCard(Request $request, $businessCardSlug, $storeId)
    {
        $data = $request->all();

        $result = $this->businessCardService->updateBusinessCard($data, $storeId, $businessCardSlug);

        return response()->json($result);
    }

    // Get Business Card
    public function getBusinessCard(int $storeId, string $businessCardSlug): JsonResponse
    {
        $result = $this->businessCardService->getBusinessCard($storeId, $businessCardSlug);

        return response()->json($result);
    }
    
    public function getBusinessCardsBy(Request $request, $business_id)
{
    $businessCardsPerStorefront = $this->businessCardService->getBusinessCardsBy($business_id);

    if (empty($businessCardsPerStorefront)) {
        return APIResponse::success([], 'No business cards found for this business.');
    }

    return APIResponse::success($businessCardsPerStorefront, 'Business cards grouped by storefront retrieved successfully');
}
    
}
