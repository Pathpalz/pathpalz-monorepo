<?php

namespace App\Http\Controllers\API\User;

use App\Http\Controllers\Controller;
use App\Http\Requests\RemoveImageRequest;
use App\Models\OrderReturn;
use App\Services\UserOrderReturnService;
use Illuminate\Http\JsonResponse;
use Illuminate\Http\Request;
use Illuminate\Validation\Rule;
use Spatie\MediaLibrary\MediaCollections\Exceptions\FileDoesNotExist;
use Spatie\MediaLibrary\MediaCollections\Exceptions\FileIsTooBig;

class UserOrderReturnController extends Controller
{
    public function __construct(protected UserOrderReturnService $orderReturnService)
    {}

    public function index(Request $request): JsonResponse
    {
        return $this->orderReturnService->index($request->input('per_page', 30));
    }

    public function show($slug): JsonResponse
    {
        return $this->orderReturnService->show($slug);
    }

    /**
     * @throws FileDoesNotExist
     * @throws FileIsTooBig
     */
    public function store(Request $request): JsonResponse
    {
        $validatedData = $request->validate([
            'order_item' => ['required', 'exists:order_items,id'],
            'reason' => ['sometimes', 'nullable', 'string', Rule::in(OrderReturn::REASONS)],
            'comment' => ['sometimes', 'nullable', 'string'],
            'images' => ['sometimes', 'nullable', 'array'],
            'images.*' => ['required', 'image', 'mimes:jpeg,png,jpg,gif,webp', 'max:5120'],
            'videos' => ['sometimes', 'nullable', 'array'],
            'videos.*' => ['required', 'file', 'mimes:mp4,webm,ogg,quicktime', 'max:20480'],
        ]);
        return $this->orderReturnService->store($validatedData);
    }

    public function cancel($slug): JsonResponse
    {
        return $this->orderReturnService->cancel($slug);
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
