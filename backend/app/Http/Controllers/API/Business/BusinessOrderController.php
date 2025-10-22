<?php

namespace App\Http\Controllers\API\Business;

use App\Enums\OrderStatusEnum;
use App\Http\Controllers\Controller;
use App\Services\Business\BusinessOrderService;
use Illuminate\Contracts\Pagination\LengthAwarePaginator;
use Illuminate\Http\JsonResponse;
use Illuminate\Http\Request;
use Illuminate\Validation\Rule;

class BusinessOrderController extends Controller
{
    public function __construct(protected BusinessOrderService $businessOrderService)
    {}

    public function index(Request $request): LengthAwarePaginator
    {
        $validatedData = $request->validate([
            'status' => ['nullable', 'string', Rule::enum(OrderStatusEnum::class)],
        ]);
        return $this->businessOrderService->getAll($validatedData);
    }

    public function single($orderSlug): JsonResponse
    {
        return $this->businessOrderService->singleOrder($orderSlug);
    }

    public function confirmOrder(Request $request, $orderSlug): JsonResponse
    {
        $validatedRequest = $request->validate([
            'is_confirmed' => ['required', 'boolean'],
            'reason' => ['nullable', 'string', Rule::excludeIf(fn () => $request->input('is_confirmed') === true)],
        ]);
        return $this->businessOrderService->confirmOrder($orderSlug, $validatedRequest);
    }

    // public function dispatchOrder(Request $request, $orderSlug): JsonResponse
    // {
    //     $validatedRequest = $request->validate([
    //         'delivery_information' => ['nullable', 'string'],
    //         'dispatch_phone_number' => ['nullable', 'string'],
    //         'plate_number' => ['nullable', 'string'],
    //         'drivers_name' => ['nullable', 'string'],
    //         'images' => ['nullable', 'array'],
    //         'images.*' => ['file', 'mimes:jpeg,jpg,png', 'max:1024'],
    //     ]);
    //     return $this->businessOrderService->dispatchOrder($orderSlug, $validatedRequest);
    // }
    
        public function dispatchOrder(Request $request, $orderSlug): JsonResponse
    {
        $validatedRequest = $request->validate([
            'delivery_information' => ['required', Rule::in(['Post', 'Dispatch driver', 'Cargo/Shipping'])],
            'dispatch_phone_number' => ['nullable', 'string'],
            'plate_number' => ['nullable', 'string'],
            'drivers_name' => ['nullable', 'string'],
            'images' => ['nullable', 'array'],
            'images.*' => ['file', 'mimes:jpeg,jpg,png', 'max:1024'],
        ]);
    
        return $this->businessOrderService->dispatchOrder($orderSlug, $validatedRequest);
    }


    public function markCompleted(Request $request, $orderSlug): JsonResponse
    {
        $validatedRequest = $request->validate([
            'order_items' => ['nullable', 'array'],
            'order_items.*' => ['nullable', 'string', 'exists:order_items,slug'],
        ]);
        return $this->businessOrderService->markCompleted($orderSlug, $validatedRequest);
    }
}
