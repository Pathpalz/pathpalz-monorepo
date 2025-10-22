<?php

namespace App\Services;

use App\Models\ShippingDetail;
use App\Traits\GetAuthUserProfileTrait;
use Exception;
use Illuminate\Support\Str;

class ShippingDetailsService
{
    use GetAuthUserProfileTrait;

    /**
     * @throws Exception
     */
    public function create(array $data): ShippingDetail
    {
        return ShippingDetail::create([
            'slug' => Str::uuid(),
            'tracking_number' => $data['tracking_number'],
            'order_id' => $data['order_id'],
            'order_item_id' => $data['order_item_id'],
            'address_line1' => $data['address_line1'],
            'address_line2' => $data['address_line2'],
            'city' => $data['city'],
            'state' => $data['state'],
            'postal_code' => $data['postal_code'],
            'country' => $data['country'],
            'shipping_cost' => $data['shipping_cost'],
            'shipping_cost_currency' => $data['shipping_cost_currency'],
            'estimated_delivery_time' => $data['estimated_delivery_time'] ?? null,
            'delivery_date' => $data['delivery_date'] ?? null,
            'landmark' => $data['landmark'],
            'additional_info' => $data['additional_info'],
        ]);
    }

    public function update(ShippingDetail $shippingDetail, array $data): ShippingDetail
    {
        $shippingDetail->update([
            'address_line1' => $data['address_line1'],
            'address_line2' => $data['address_line2'],
            'city' => $data['city'],
            'state' => $data['state'],
            'postal_code' => $data['postal_code'],
            'country' => $data['country'],
            'landmark' => $data['landmark'],
            'additional_info' => $data['additional_info'],
        ]);
        return $shippingDetail;
    }

    public function findByIdOrUuid($shippingDetailId)
    {
        return ShippingDetail::where('id', $shippingDetailId)->orWhere('slug', $shippingDetailId)->first();
    }

    public function findByOrderId($orderId)
    {
        return ShippingDetail::where('order_id', $orderId)->get();
    }

    public function findByOrderItemId($orderId)
    {
        return ShippingDetail::where('order_item_id', $orderId)->first();
    }

    public function delete(ShippingDetail $shippingDetail): void
    {
        $shippingDetail->delete();
    }

    public function getAll(int $perPage = 15): object
    {
        return ShippingDetail::query()->paginate($perPage);
    }
}
