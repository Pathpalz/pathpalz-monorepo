<?php

namespace App\Services;

use App\Models\ShippingOption;

class ShippingOptionService
{
    public function findByIdOrUuid($shippingOptionId)
    {
        return ShippingOption::where('id', $shippingOptionId)->orWhere('slug', $shippingOptionId)->first();
    }

    public function getAll(int $perPage = 15): object
    {
        return ShippingOption::query()->paginate($perPage);
    }
}
