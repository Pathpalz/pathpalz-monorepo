<?php

namespace App\Services\Admin;

use App\Models\ShippingOption;
use App\Traits\GetAuthUserProfileTrait;
use Exception;
use Illuminate\Support\Str;

class AdminShippingOptionService
{
    use GetAuthUserProfileTrait;

    /**
     * @throws Exception
     */
    public function create(array $data): ShippingOption
    {
        return ShippingOption::create([
            'slug' => Str::uuid(),
            'name' => $data['name'],
            'code' => $data['code'],
            'price' => $data['price'],
            'currency' => $data['currency'] ?? 'USD',
            'description' => $data['description'],
            'estimated_delivery_time' => $data['estimated_delivery_time'] ?? null,
            'status' => $data['status'] ?? 1,
            'last_updated_by' => request()->user['id']
        ]);
    }

    /**
     * @throws Exception
     */
    public function update(ShippingOption $shippingOption, array $data): ShippingOption
    {
        $shippingOption->update([
            'name' => $data['name'],
            'code' => $data['code'],
            'price' => $data['price'],
            'currency' => $data['currency'] ?? 'USD',
            'description' => $data['description'],
            'estimated_delivery_time' => $data['estimated_delivery_time'],
            'status' => $data['status'] ?? 1,
            'last_updated_by' => request()->user['id']
        ]);
        return $shippingOption;
    }

    public function findByIdOrUuid($shippingOptionId)
    {
        return ShippingOption::where('id', $shippingOptionId)->orWhere('slug', $shippingOptionId)->first();
    }

    public function delete(ShippingOption $shippingOption): void
    {
        $shippingOption->delete();
    }

    public function getAll(int $perPage = 15): object
    {
        return ShippingOption::query()->paginate($perPage);
    }
}
