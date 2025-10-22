<?php

namespace App\Services\Business;

use App\Traits\OrderReturnTrait;
use Illuminate\Http\JsonResponse;
use Spatie\MediaLibrary\MediaCollections\Exceptions\FileDoesNotExist;
use Spatie\MediaLibrary\MediaCollections\Exceptions\FileIsTooBig;

class BusinessOrderReturnService
{
    use OrderReturnTrait;

    public function index($perPage, $status = 'all'): JsonResponse
    {
        return $this->getBusinessReturns($perPage, $status);
    }

    public function show($slug): JsonResponse
    {
        return $this->singleBusinessReturn($slug);
    }

    public function rejectReturnRequest($slug, $reason): JsonResponse
    {
        return $this->businessRejectReturnRequest($slug, $reason);
    }

    public function acceptReturnRequest($slug): JsonResponse
    {
        return $this->businessAcceptReturnRequest($slug);
    }

    public function addDeliveryInfoToReturn($slug, $request): JsonResponse
    {
        return $this->businessAddDeliveryInfoToReturn($slug, $request);
    }

    public function updateStatus($slug, $status): JsonResponse
    {
        return $this->businessUpdateStatus($slug, $status);
    }

    /**
     * @throws FileIsTooBig
     * @throws FileDoesNotExist
     */
    public function addMedia($data, $slug): JsonResponse
    {
        return $this->businessAddMediaToAnOrderReturn($data, $slug);
    }

    public function removeMedia($mediaID, $slug): JsonResponse
    {
        return $this->businessRemoveMediaFromAnOrderReturn($mediaID, $slug);

    }
}
