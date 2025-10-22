<?php

namespace App\Services;

use App\Traits\OrderReturnTrait;
use Illuminate\Http\JsonResponse;
use Spatie\MediaLibrary\MediaCollections\Exceptions\FileDoesNotExist;
use Spatie\MediaLibrary\MediaCollections\Exceptions\FileIsTooBig;

class UserOrderReturnService
{
    use OrderReturnTrait;

    public function index($perPage): JsonResponse
    {
        return $this->getReturns(request()->user['id'], $perPage);
    }

    public function show($slug): JsonResponse
    {
        return $this->singleReturn(request()->user['id'], $slug);
    }

    /**
     * @throws FileIsTooBig
     * @throws FileDoesNotExist
     */
    public function store($data): JsonResponse
    {
        return $this->storeAReturn(request()->user['id'], $data);
    }

    public function cancel($slug): JsonResponse
    {
        return $this->cancelAReturn(request()->user['id'], $slug);
    }

    /**
     * @throws FileIsTooBig
     * @throws FileDoesNotExist
     */
    public function addMedia($data, $slug): JsonResponse
    {
        return $this->addMediaToAnOrderReturn($data, $slug, request()->user['id']);
    }

    public function removeMedia($mediaID, $slug): JsonResponse
    {
        return $this->removeMediaFromAnOrderReturn($mediaID, $slug, request()->user['id']);
    }
}
