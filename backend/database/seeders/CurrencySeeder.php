<?php

namespace Database\Seeders;

use Illuminate\Database\Console\Seeds\WithoutModelEvents;
use Illuminate\Database\Seeder;
use Illuminate\Support\Facades\DB;

class CurrencySeeder extends Seeder
{
    /**
     * Run the database seeds.
     *
     * @return void
     */
    public function run()
    {
        $currencies = [
            ['code' => 'AED', 'symbol' => 'د.إ', 'rate' => 3.67],
            ['code' => 'ARS', 'symbol' => '$', 'rate' => 860],
            ['code' => 'AUD', 'symbol' => 'A$', 'rate' => 1.55],
            ['code' => 'BDT', 'symbol' => '৳', 'rate' => 109],
            ['code' => 'BHD', 'symbol' => '.د.ب', 'rate' => 0.38],
            ['code' => 'BRL', 'symbol' => 'R$', 'rate' => 5.05],
            ['code' => 'CAD', 'symbol' => 'C$', 'rate' => 1.35],
            ['code' => 'CHF', 'symbol' => 'CHF', 'rate' => 0.91],
            ['code' => 'CLP', 'symbol' => '$', 'rate' => 970],
            ['code' => 'CNY', 'symbol' => '¥', 'rate' => 7.24],
            ['code' => 'COP', 'symbol' => '$', 'rate' => 3900],
            ['code' => 'CZK', 'symbol' => 'Kč', 'rate' => 23.2],
            ['code' => 'DKK', 'symbol' => 'kr', 'rate' => 6.9],
            ['code' => 'EGP', 'symbol' => '£', 'rate' => 48.5],
            ['code' => 'EUR', 'symbol' => '€', 'rate' => 0.92],
            ['code' => 'GBP', 'symbol' => '£', 'rate' => 0.78],
            ['code' => 'GHS', 'symbol' => '₵', 'rate' => 13.0],
            ['code' => 'HKD', 'symbol' => 'HK$', 'rate' => 7.83],
            ['code' => 'HUF', 'symbol' => 'Ft', 'rate' => 357],
            ['code' => 'IDR', 'symbol' => 'Rp', 'rate' => 15800],
            ['code' => 'ILS', 'symbol' => '₪', 'rate' => 3.7],
            ['code' => 'INR', 'symbol' => '₹', 'rate' => 83.1],
            ['code' => 'JPY', 'symbol' => '¥', 'rate' => 148.6],
            ['code' => 'KES', 'symbol' => 'KSh', 'rate' => 130],
            ['code' => 'KRW', 'symbol' => '₩', 'rate' => 1350],
            ['code' => 'KWD', 'symbol' => 'د.ك', 'rate' => 0.31],
            ['code' => 'LKR', 'symbol' => 'Rs', 'rate' => 304],
            ['code' => 'MXN', 'symbol' => '$', 'rate' => 16.9],
            ['code' => 'MYR', 'symbol' => 'RM', 'rate' => 4.72],
            ['code' => 'NGN', 'symbol' => '₦', 'rate' => 1300],
            ['code' => 'NOK', 'symbol' => 'kr', 'rate' => 10.6],
            ['code' => 'NZD', 'symbol' => 'NZ$', 'rate' => 1.63],
            ['code' => 'PEN', 'symbol' => 'S/', 'rate' => 3.7],
            ['code' => 'PHP', 'symbol' => '₱', 'rate' => 56.2],
            ['code' => 'PKR', 'symbol' => '₨', 'rate' => 278],
            ['code' => 'PLN', 'symbol' => 'zł', 'rate' => 4.0],
            ['code' => 'QAR', 'symbol' => 'ر.ق', 'rate' => 3.64],
            ['code' => 'RON', 'symbol' => 'lei', 'rate' => 4.6],
            ['code' => 'RUB', 'symbol' => '₽', 'rate' => 92],
            ['code' => 'SAR', 'symbol' => '﷼', 'rate' => 3.75],
            ['code' => 'SEK', 'symbol' => 'kr', 'rate' => 10.1],
            ['code' => 'SGD', 'symbol' => 'S$', 'rate' => 1.35],
            ['code' => 'THB', 'symbol' => '฿', 'rate' => 36.3],
            ['code' => 'TRY', 'symbol' => '₺', 'rate' => 32.1],
            ['code' => 'TZS', 'symbol' => 'TSh', 'rate' => 2560],
            ['code' => 'UAH', 'symbol' => '₴', 'rate' => 39.0],
            ['code' => 'USD', 'symbol' => '$', 'rate' => 1],
            ['code' => 'VND', 'symbol' => '₫', 'rate' => 24500],
            ['code' => 'ZAR', 'symbol' => 'R', 'rate' => 18.9],
        ];

        DB::table('currencies')->insert($currencies);
    }
}
