<?php

namespace App\Http\Controllers\API\Business;

use App\Http\Controllers\Controller;
use App\Http\Requests\CustomiseStoreRequest;
use App\Models\Storefront;
use App\Services\CustomStoreService;
use App\Traits\GetAuthUserProfileTrait;
use Illuminate\Http\JsonResponse;
use Illuminate\Http\Request;


class BusinessStoreCustomizationController extends Controller
{
    use GetAuthUserProfileTrait;

    protected $customStoreService;

    public function __construct(CustomStoreService $customStoreService)
    {
        $this->customStoreService = $customStoreService;
    }

    public function StoreCustomization(CustomiseStoreRequest $request, $storeId): JsonResponse
    {
        $getStoreId = Storefront::where('id', $storeId)
            ->where('business_id', request()->user['id'])
            ->first();

        // If no storefront is found, throw an exception or handle it differently
        if (!$getStoreId) {
            throw new \Exception('Unauthorized. Storefront not found or does not belong to the user.');
        }

        $data = $request->validated();
        $data['business_id'] = request()->user['id'];
        $data['store_id'] = $getStoreId->id;


        if ($request->hasFile('headline_background_image')) {
            $file = $request->file('headline_background_image');
            $path = $file->store('headline_background_images', 'public');

            $baseUrl = 'https://service.pathpalz.com/service/storage/app/public/';
            $data['headline_background_image'] = $baseUrl . $path;
        }

        $customiseStore = $this->customStoreService->create($data);

        return response()->json([
            'success' => true,
            'data' => $customiseStore,
        ], 201);
    }


    /**
     * Update an existing customise store entry.
     */
    public function UpdateStoreCustomization(CustomiseStoreRequest $request, $id): JsonResponse
    {
        $data = $request->validated();
        $data['business_id'] = request()->user['id'];

        if ($request->hasFile('headline_background_image')) {
            $file = $request->file('headline_background_image');
            $path = $file->store('headline_background_images', 'public');

            $baseUrl = 'https://service.pathpalz.com/service/storage/app/public/';
            $data['headline_background_image'] = $baseUrl . $path;
        }

        $customiseStore = $this->customStoreService->update($id, $data);

        if (!$customiseStore) {
            return response()->json([
                'success' => false,
                'message' => 'Customise Store not found',
            ], 404);
        }

        return response()->json([
            'success' => true,
            'data' => $customiseStore,
        ]);
    }


    /**
     * Get a single customise store entry by ID.
     */
    public function FetchStoreCustomization($id): JsonResponse
    {
        $customiseStore = $this->customStoreService->find($id);

        if (!$customiseStore) {
            return response()->json([
                'success' => false,
                'message' => 'Customisation is not found for this store',
            ], 404);
        }

        return response()->json([
            'success' => true,
            'data' => $customiseStore,
        ]);
    }
    
    /**
     * Retrieve all customised store entries for the authenticated business.
     */
    public function getAllCustomizations(Request $request)
    {
        $customizations = $this->customStoreService->getAllCustomizations();

        return response()->json([
            'success' => true,
            'data' => $customizations,
        ]);
    }



    /**
     * Get all customise store entries.
     */
    public function index(): JsonResponse
    {
        $customiseStores = $this->customStoreService->getAll();

        return response()->json([
            'success' => true,
            'data' => $customiseStores,
        ]);
    }


}
