<?php

namespace App\Http\Controllers\API\Business;

use App\Enums\OrderReturnStatusEnum;
use App\Http\Controllers\Controller;
use App\Http\Requests\RemoveImageRequest;
use App\Services\Business\BusinessOrderReturnService;
use Illuminate\Http\JsonResponse;
use Illuminate\Http\Request;
use Illuminate\Validation\Rule;
use Spatie\MediaLibrary\MediaCollections\Exceptions\FileDoesNotExist;
use Spatie\MediaLibrary\MediaCollections\Exceptions\FileIsTooBig;

class BusinessOrderReturnController extends Controller
{
    public function __construct(protected BusinessOrderReturnService $orderReturnService)
    {}

    public function index(Request $request): JsonResponse
    {
        return $this->orderReturnService->index($request->input('per_page', 30), $request->input('status', 'all'));
    }

    public function show($slug): JsonResponse
    {
        return $this->orderReturnService->show($slug);
    }

    public function getStatuses(): JsonResponse
    {
        return response()->json(OrderReturnStatusEnum::cases());
    }

    public function updateStatus(Request $request, $slug): JsonResponse
    {
        $validatedData = $request->validate([
            'status' => Rule::enum(OrderReturnStatusEnum::class),
        ]);
        return $this->orderReturnService->updateStatus($slug, $validatedData['status']);
    }

    public function rejectReturnRequest(Request $request, $slug): JsonResponse
    {
        $validatedData = $request->validate([
            'reason' => ['required', 'string'],
        ]);
        return $this->orderReturnService->rejectReturnRequest($slug, $validatedData['reason']);
    }

    public function acceptReturnRequest($slug): JsonResponse
    {
        return $this->orderReturnService->acceptReturnRequest($slug);
    }

    public function addDeliveryDetails(Request $request, $slug): JsonResponse
    {
        $validatedData = $request->validate([
            'delivery_information' => ['nullable', 'string'],
            'driver_phone' => ['required', 'string'],
            'plate_number' => ['required', 'string'],
            'driver_name' => ['required', 'string'],
            'driver_id' => ['nullable', 'string'],
            'address_line1' => ['nullable', 'string'],
        ]);
        return $this->orderReturnService->addDeliveryInfoToReturn($slug, $request);
    }

    /**
     * @throws FileDoesNotExist
     * @throws FileIsTooBig
     */
    public function addMedia(Request $request, $slug): JsonResponse
    {
        $validatedData = $request->validate([
            'images' => ['sometimes', 'nullable', 'array'],
            'images.*' => ['required', 'image', 'mimes:jpeg,png,jpg,gif,webp', 'max:5120'],
            'videos' => ['sometimes', 'nullable', 'array'],
            'videos.*' => ['required', 'file', 'mimes:mp4,webm,ogg,quicktime', 'max:20480'],
        ]);
        return $this->orderReturnService->addMedia($validatedData, $slug);
    }

    public function removeMedia(RemoveImageRequest $request, $slug): JsonResponse
    {
        return $this->orderReturnService->removeMedia($request->input('id'), $slug);
    }
}
