<?php

namespace App\Services;

use App\Http\Requests\ListDiscountCodeRequest;
use App\Http\Requests\StoreDiscountCodeRequest;
use App\Http\Requests\UpdateDiscountCodeRequest;
use App\Models\DiscountCode;
use App\Traits\GetAuthUserProfileTrait;
use Exception;
use Illuminate\Support\Carbon;
use Illuminate\Support\Str;

class DiscountCodeService
{
    use GetAuthUserProfileTrait;

    /**
     * @throws Exception
     */
    public function create(StoreDiscountCodeRequest $request): DiscountCode
    {
        return DiscountCode::create([
            'slug' => Str::uuid(),
            'code' => $request->code,
            'amount' => $request->amount,
            'percentage' => $request->percentage,
            'expires_at' => Carbon::parse($request->expires_at),
            'created_by' => request()->user['id']
        ]);
    }

    public function update(UpdateDiscountCodeRequest $request, DiscountCode $discountCode): DiscountCode
    {
        $discountCode->update([
            'code' => $request->code,
            'amount' => $request->amount ?? 0,
            'percentage' => $request->percentage ?? 0,
            'expires_at' => Carbon::parse($request->expires_at),
            'created_by' => request()->user['id']
        ]);
        return $discountCode;
    }

    public function findByIdOrUuid($discountCodeId): ?DiscountCode
    {
        return DiscountCode::where('id', $discountCodeId)->orWhere('slug', $discountCodeId)->first();
    }

    public function delete(DiscountCode $discountCode): void
    {
        $discountCode->delete();
    }

    public function getAll(ListDiscountCodeRequest $request): object
    {
        $perPage = $request->query('per_page', 15);
        $search = $request->query('search');
        $from = $request->query('from') ? Carbon::parse($request->query('from')) : null;
        $to = $request->query('to') ? Carbon::parse($request->query('to')) : null;
        $query = DiscountCode::query();
        if ($search) {
            $query->where('code', 'like', '%' . $search . '%');
        }
        if (!is_null($from) && !is_null($to)) {
            $query->whereBetween('expires_at', [$from, $to]);
        }
        return $query->paginate($perPage);
    }
}
