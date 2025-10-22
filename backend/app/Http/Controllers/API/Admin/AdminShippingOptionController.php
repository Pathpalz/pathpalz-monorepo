<?php

namespace App\Http\Controllers\API\Admin;

use App\Http\Controllers\Controller;
use App\Http\Requests\ListShippingOptionRequest;
use App\Http\Requests\StoreShippingOptionRequest;
use App\Services\Admin\AdminShippingOptionService;
use App\Services\ShippingOptionService;
use Exception;
use Illuminate\Http\JsonResponse;

class AdminShippingOptionController extends Controller
{
    public function __construct(protected AdminShippingOptionService $shippingOptionService)
    {}

    /**
     * Display a listing of the resource.
     *
     * @param ListShippingOptionRequest $request
     * @return JsonResponse
     */
    public function index(ListShippingOptionRequest $request): JsonResponse
    {
        $shippingOptions = $this->shippingOptionService->getAll($request->query('per_page', 15));
        return response()->json($shippingOptions);
    }

    /**
     *]
     * @param StoreShippingOptionRequest $request
     * @return JsonResponse
     * @throws \Exception
     */
    public function store(StoreShippingOptionRequest $request): JsonResponse
    {
        try{
            $shippingOption = $this->shippingOptionService->create($request->validated());
            return response()->json(['message' => "Shipping Option created successfully", 'data' => $shippingOption], 201);
        } catch (Exception $e) {
            return response()->json(['error' => $e->getMessage()], 422);
        }
    }

    /**
     * Display the specified resource.
     *
     * @param string $shippingOption
     * @return JsonResponse
     */
    public function show(string $shippingOption): JsonResponse
    {
        $shippingOption = $this->shippingOptionService->findByIdOrUuid($shippingOption);
        if (!$shippingOption) {
            return response()->json(['message' => 'Shipping Option not found.'], 404);
        }
        return response()->json($shippingOption);
    }

    /**
     * Update the specified resource in storage.
     *
     * @param StoreShippingOptionRequest $request
     * @param string $shippingOption
     * @return JsonResponse
     */
    public function update(StoreShippingOptionRequest $request, string $shippingOption): JsonResponse
    {
        try {
            $shippingOption = $this->shippingOptionService->findByIdOrUuid($shippingOption);
            if (!$shippingOption) {
                return response()->json(['message' => 'Shipping Option not found.'], 404);
            }
            $shippingOption = $this->shippingOptionService->update($shippingOption, $request->validated());
            return response()->json(['message' => "Shipping Option updated successfully", 'data' => $shippingOption]);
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
        $shippingOption = $this->shippingOptionService->findByIdOrUuid($slug);
        if (!$shippingOption) {
            return response()->json(['message' => 'Shipping Option not found.'], 404);
        }
        $this->shippingOptionService->delete($shippingOption);
        return response()->json(['message' => "Shipping Option deleted successfully"]);
    }
}
