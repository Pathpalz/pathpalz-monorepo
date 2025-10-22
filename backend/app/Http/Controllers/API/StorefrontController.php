<?php

namespace App\Http\Controllers\API;


use App\Http\Controllers\Controller;
use App\Http\Requests\GetStorefrontByUrlRequest;
use App\Http\Requests\GuestSingleStorefrontRequest;
use App\Services\StorefrontService;
use Illuminate\Http\JsonResponse;
use Illuminate\Http\Request;

class StorefrontController extends Controller
{
    protected $storefrontService;

    public function __construct(StorefrontService $storefrontService)
    {
        $this->storefrontService = $storefrontService;
    }

    /**
     * Show the details of a specific storefront.
     */
    public function show(GuestSingleStorefrontRequest $request, $storefrontId): JsonResponse
    {
        $storefront = $this->storefrontService->findByIdOrUuid($storefrontId,
            isset($request->with_products) && (bool)$request->with_products);

        if (!$storefront) {
            return response()->json(['message' => 'Storefront not found.'], 404);
        }

        return response()->json(['storefront' => $storefront]);
    }


    public function update(Request $request, $storefrontId): JsonResponse
    {
        $storefront = $this->storefrontService->findByIdOrUuid($storefrontId, $request->input(['with_products', false]));

        if (!$storefront) {
            return response()->json(['message' => 'Storefront not found.'], 404);
        }

        return response()->json(['storefront' => $storefront]);
    }

    /**
     * Fetch a storefront by slug and its related data.
     */
    public function getStorefrontByUrl(GetStorefrontByUrlRequest $request)
    {
        $url = $request->input('url');
        $data = $this->storefrontService->fetchStorefrontData($url);

        if (!$data['storefront']) {
            return response()->json(['success' => false, 'message' => 'Storefront not found.'], 404);
        }

        return response()->json(['success' => true, 'data' => $data], 200);
    }
}
