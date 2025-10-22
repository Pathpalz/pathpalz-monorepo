<?php

namespace App\Services\Admin;

use App\Traits\OrderReturnTrait;
use Illuminate\Http\JsonResponse;

class AdminOrderReturnService
{
    use OrderReturnTrait;

    public function index($perPage, $status = 'all'): JsonResponse
    {
        return $this->getAdminReturns($perPage, $status);
    }

    public function show($slug): JsonResponse
    {
        return $this->singleAdminReturn($slug);
    }

    public function rejectReturnRequest($slug, $reason): JsonResponse
    {
        return $this->adminRejectReturnRequest($slug, $reason);
    }

    public function acceptReturnRequest($slug): JsonResponse
    {
        return $this->adminAcceptReturnRequest($slug);
    }

    public function updateStatus($slug, $status): JsonResponse
    {
        return $this->updateStatusByAdmin($slug, $status);
    }
}
