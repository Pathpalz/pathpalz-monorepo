<?php

namespace App\Services;

use App\Http\Requests\StorePaymentGatewayOptionRequest;
use App\Http\Requests\UpdatePaymentGatewayOptionRequest;
use App\Models\PaymentGatewayOption;
use Exception;
use Illuminate\Support\Str;

class PaymentGatewayOptionService
{
    /**
     * @throws Exception
     */
    public function create(StorePaymentGatewayOptionRequest $request): PaymentGatewayOption
    {
        $paymentGatewayOption = PaymentGatewayOption::create([
            'slug' => Str::uuid(),
            'name' => $request->input('name'),
            'created_by' => request()->user['id']
        ]);
        if (!empty($request->file('image'))) {
            $paymentGatewayOption->addMedia($request->file('image'))->toMediaCollection('image');
        }
        return $paymentGatewayOption;
    }

    /**
     * @throws Exception
     */
    public function update(PaymentGatewayOption $paymentGatewayOption, UpdatePaymentGatewayOptionRequest $request): PaymentGatewayOption
    {
        $paymentGatewayOption->update([
            'name' => $request->input('name'),
            'created_by' => request()->user['id']
        ]);
        if ($request->hasFile('image') && !empty($request->file('image'))) {
            $paymentGatewayOption->clearMediaCollection('image');
            $paymentGatewayOption->addMedia($request->file('image'))->toMediaCollection('image');
        }
        return $paymentGatewayOption;
    }

    public function findByIdOrUuid($paymentGatewayOptionId)
    {
        return PaymentGatewayOption::where('id', $paymentGatewayOptionId)->orWhere('slug', $paymentGatewayOptionId)->first();
    }

    public function delete(PaymentGatewayOption $paymentGatewayOption): void
    {
        $paymentGatewayOption->delete();
    }

    public function getAll(int $perPage = 15): object
    {
        return PaymentGatewayOption::query()->paginate($perPage);
    }
}
