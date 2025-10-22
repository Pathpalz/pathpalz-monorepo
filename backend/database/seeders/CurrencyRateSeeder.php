<?php

namespace Database\Seeders;

use App\Models\CurrencyRate;
use Illuminate\Database\Console\Seeds\WithoutModelEvents;
use Illuminate\Database\Seeder;

class CurrencyRateSeeder extends Seeder
{
    /**
     * Run the database seeds.
     *
     * @return void
     */
    public function run()
    {
        $ccurrencyRates = [
            ['from' => 'USD', 'to' => 'NGN', 'rate' => 1610],
            ['from' => 'USD', 'to' => 'GBP', 'rate' => 0.75],

            ['from' => 'GBP', 'to' => 'NGN', 'rate' => 2128.76],
            ['from' => 'GBP', 'to' => 'USD', 'rate' => 1.33],

            ['from' => 'NGN', 'to' => 'GBP', 'rate' => 0.00047],
            ['from' => 'NGN', 'to' => 'USD', 'rate' => 0.00062],
        ];

        foreach ($ccurrencyRates as $ccurrencyRate) {
            CurrencyRate::create($ccurrencyRate);
        }
    }
}
