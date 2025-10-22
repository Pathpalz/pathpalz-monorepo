<?php

namespace App\Http\Controllers\API;

use App\Http\Controllers\Controller;
use App\Http\Requests\ListShippingOptionRequest;
use App\Services\ShippingOptionService;
use Illuminate\Http\JsonResponse;

class ShippingOptionController extends Controller
{
    public function __construct(protected ShippingOptionService $shippingOptionService)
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
}
