<?php

namespace App\Http\Controllers\API\Admin;

use App\Enums\OrderReturnStatusEnum;
use App\Http\Controllers\Controller;
use App\Services\Admin\AdminOrderReturnService;
use Illuminate\Http\JsonResponse;
use Illuminate\Http\Request;
use Illuminate\Validation\Rule;

class AdminOrderReturnController extends Controller
{
    public function __construct(protected AdminOrderReturnService $orderReturnService)
    {}

    public function index(Request $request): JsonResponse
    {
        return $this->orderReturnService->index($request->input('per_page', 30), $request->input('status', 'all'));
    }

    public function show($slug): JsonResponse
    {
        return $this->orderReturnService->show($slug);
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
}
