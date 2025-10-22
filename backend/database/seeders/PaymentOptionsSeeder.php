<?php

namespace Database\Seeders;

use App\Models\PaymentGatewayOption;
use App\Models\User;
use Illuminate\Database\Console\Seeds\WithoutModelEvents;
use Illuminate\Database\Seeder;
use Illuminate\Support\Str;

class PaymentOptionsSeeder extends Seeder
{
    /**
     * Run the database seeds.
     *
     * @return void
     */
    public function run()
    {
        $userId  = User::query()->where('usertype', '=', 'platform')->first()?->id;
        $stripePayment = PaymentGatewayOption::query()->where('name', '=', 'Stripe')->first();
        if (!$stripePayment) {
            $paymentGatewayOption = PaymentGatewayOption::query()->create([
                'slug' => Str::uuid(),
                'name' => 'Stripe',
                'created_by' => $userId,
            ]);
            $imagePath = public_path('images/stripe_logo.png');

            if (file_exists($imagePath)) {
                $paymentGatewayOption->addMedia($imagePath)
                    ->preservingOriginal()
                    ->toMediaCollection('image');
            }
        }

        $paystack = PaymentGatewayOption::query()->where('name', '=', 'Paystack')->first();
        if (!$paystack) {
            $paymentGatewayOption = PaymentGatewayOption::query()->create([
                'slug' => Str::uuid(),
                'name' => 'Paystack',
                'created_by' => $userId,
            ]);
            $imagePath = public_path('images/paystack.png');

            if (file_exists($imagePath)) {
                $paymentGatewayOption->addMedia($imagePath)
                    ->preservingOriginal()
                    ->toMediaCollection('image');
            }
        }
    }
}
