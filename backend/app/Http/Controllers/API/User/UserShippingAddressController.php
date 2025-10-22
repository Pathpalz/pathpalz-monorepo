<?php

namespace App\Http\Controllers\API\User;

use App\Http\Controllers\Controller;
use App\Http\Requests\ListShippingAddressRequest;
use App\Http\Requests\StoreShippingAddressRequest;
use App\Services\ShippingAddressService;
use Exception;
use Illuminate\Http\JsonResponse;

class UserShippingAddressController extends Controller
{
    public function __construct(protected ShippingAddressService $shippingAddressService)
    {}

    /**
     * Display a listing of the resource.
     *
     * @param ListShippingAddressRequest $request
     * @return JsonResponse
     */
    public function index(ListShippingAddressRequest $request): JsonResponse
    {
        $shippingAddresses = $this->shippingAddressService->getAll($request);
        return response()->json($shippingAddresses);
    }

    /**
     *
     * @param StoreShippingAddressRequest $request
     * @return JsonResponse
     * @throws Exception
     */
    public function store(StoreShippingAddressRequest $request): JsonResponse
    {
        try{
            $shippingAddresses = $this->shippingAddressService->create($request->validated());
            return response()->json(['message' => "Shipping Address created successfully", 'data' => $shippingAddresses], 201);
        } catch (Exception $e) {
            return response()->json(['error' => $e->getMessage()], 422);
        }
    }

    /**
     * Update the specified resource in storage.
     *
     * @param StoreShippingAddressRequest $request
     * @param string $shippingAddress
     * @return JsonResponse
     */
    public function update(StoreShippingAddressRequest $request, string $shippingAddress): JsonResponse
    {
        try {
            $shippingAddress = $this->shippingAddressService->findByIdOrUuid($shippingAddress);
            if (!$shippingAddress) {
                return response()->json(['message' => 'Shipping address not found.'], 404);
            }
            $shippingAddress = $this->shippingAddressService->update($shippingAddress, $request->validated());
            return response()->json(['message' => "Shipping address updated successfully", 'data' => $shippingAddress]);
        } catch (Exception $e) {
            return response()->json(['error' => $e->getMessage()], 422);
        }
    }

    public function setAsDefault(string $shippingAddress): JsonResponse
    {
        try {
            $shippingAddress = $this->shippingAddressService->findByIdOrUuid($shippingAddress);
            if (!$shippingAddress) {
                return response()->json(['message' => 'Shipping address not found.'], 404);
            }
            $shippingAddress = $this->shippingAddressService->setAsDefault($shippingAddress);
            return response()->json(['message' => "Shipping address set as default successfully", 'data' => $shippingAddress]);
        } catch (Exception $e) {
            return response()->json(['error' => $e->getMessage()], 422);
        }
    }

    /**
     * Remove the specified resource from storage.
     *
     * @param string $slug
     * @return JsonResponse
     */
    public function destroy(string $slug): JsonResponse
    {
        $shippingAddress = $this->shippingAddressService->findByIdOrUuid($slug);
        if (!$shippingAddress) {
            return response()->json(['message' => 'Shipping address not found.'], 404);
        }
        $this->shippingAddressService->delete($shippingAddress);
        return response()->json(['message' => "Shipping address deleted successfully"]);
    }
}
