<?php

namespace App\Services;

use App\Http\Requests\ListShippingAddressRequest;
use App\Models\ShippingAddress;
use App\Traits\DBQueryTrait;
use App\Traits\GetAuthUserProfileTrait;
use Exception;
use Illuminate\Support\Facades\DB;
use Illuminate\Support\Str;

class ShippingAddressService
{
    use GetAuthUserProfileTrait;
    use DBQueryTrait;

    /**
     * @throws Exception
     */
    public function create(array $data): ShippingAddress
    {
        return DB::transaction(function () use ($data) {
            if ($data['is_default']) {
                ShippingAddress::query()->where('user_id', request()->user['id'])
                    ->where('is_default', '=',true)
                    ->update(['is_default' => false]);
            }
            return ShippingAddress::create([
                'slug' => Str::uuid(),
                'address_line1' => $data['address_line1'],
                'address_line2' => $data['address_line2'],
                'city' => $data['city'],
                'state' => $data['state'],
                'postal_code' => $data['postal_code'],
                'country' => $data['country'],
                'landmark' => $data['landmark'],
                'additional_info' => $data['additional_info'],
                'is_default' => $data['is_default'],
                'user_id' => request()->user['id']
            ]);
        });
    }

    /**
     * @throws Exception
     */
    public function update(ShippingAddress $shippingAddress, array $data): ShippingAddress
    {
        DB::transaction(function () use ($data, $shippingAddress) {
            if ($data['is_default']) {
                ShippingAddress::query()->where('user_id', request()->user['id'])
                    ->where('is_default', '=',true)
                    ->update(['is_default' => false]);
            }
            $shippingAddress->update([
                'address_line1' => $data['address_line1'],
                'address_line2' => $data['address_line2'],
                'city' => $data['city'],
                'state' => $data['state'],
                'postal_code' => $data['postal_code'],
                'country' => $data['country'],
                'landmark' => $data['landmark'],
                'additional_info' => $data['additional_info'],
                'is_default' => $data['is_default'],
            ]);
        });

        return $shippingAddress->refresh();
    }

    /**
     * @throws Exception
     */
    public function setAsDefault(ShippingAddress $shippingAddress): ShippingAddress
    {
        DB::transaction(function () use ($shippingAddress) {
            ShippingAddress::query()->where('user_id', request()->user['id'])
                ->where('is_default', '=',true)
                ->update(['is_default' => false]);

            $shippingAddress->update([
                'is_default' => 1,
            ]);
        });

        return $shippingAddress->refresh();
    }

    public function findByIdOrUuid($shippingAddressId)
    {
        $query = ShippingAddress::query()->where('id', $shippingAddressId)
            ->orWhere('slug', $shippingAddressId);
        $this->dbQuery($query);
        return $query->first();
    }

    public function delete(ShippingAddress $shippingAddress): void
    {
        $shippingAddress->delete();
    }

    public function getAll(ListShippingAddressRequest $request): object
    {
        $perPage = $request->query('per_page', 15);

        $query = ShippingAddress::query();
        if ($request->query('search')) {
            $query->where('address_line1', 'like', '%' . $request->query('search') . '%')
                ->orWhere('address_line2', 'like', '%' . $request->query('search') . '%')
                ->orWhere('city', 'like', '%' . $request->query('search') . '%')
                ->orWhere('state', 'like', '%' . $request->query('search') . '%')
                ->orWhere('country', 'like', '%' . $request->query('search') . '%');
        }
        return $query->where('user_id', request()->user['id'])->paginate($perPage);
    }
}
