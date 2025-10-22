<?php

namespace App\Traits;

use App\Models\CurrencyRate;
use AshAllenDesign\LaravelExchangeRates\Exceptions\InvalidCurrencyException;
use AshAllenDesign\LaravelExchangeRates\Exceptions\InvalidDateException;
use Carbon\Carbon;
use Exception;
use Illuminate\Http\Client\RequestException;
use Illuminate\Support\Facades\Cache;
use AshAllenDesign\LaravelExchangeRates\Facades\ExchangeRate;
use Psr\SimpleCache\InvalidArgumentException;

trait CurrencyTrait
{
    public function getConvertedPrice($targetCurrency, $originalCurrency, $itemPrice): array
    {
        if ($targetCurrency && ($targetCurrency !== $originalCurrency)) {
            try {
                list($currencyRate, $convertedPrice) = $this->convertCurrency($itemPrice, $originalCurrency, $targetCurrency);
                return [$currencyRate, round($convertedPrice, 2)];
            } catch (\Exception $e) {
                return [1, $itemPrice];
            }
        } else {
            return [1, $itemPrice];
        }
    }

    /**
     * @throws Exception
     */
    public function convertCurrency($amount, $fromCurrency, $toCurrency): array
    {
        if ($fromCurrency === $toCurrency) {
            return [1, $amount];
        }

        if (Cache::has($fromCurrency.'_'.$toCurrency)) {
            $currencyRate = Cache::get($fromCurrency.'_'.$toCurrency);
        } else {
            $currencyRate = CurrencyRate::query()->select('rate')->where('from', $fromCurrency)->where('to', $toCurrency)->first()->rate;
            if (!$currencyRate) {
                throw new Exception("Conversion from {$fromCurrency} to {$toCurrency} not available.");
            }
            $this::cacheDailyCurrencyRateData($fromCurrency, $toCurrency, $currencyRate);
        }
        return [$currencyRate, $amount * $currencyRate];
    }

    public function cacheDailyCurrencyRateData(string $baseCurrency, string $exchangePair, float $rate): void
    {
        $cacheKey = $baseCurrency.'_'.$exchangePair;
        if (!Cache::has($cacheKey)) {
            Cache::put($cacheKey, $rate, self::secondsUntil1AMUTC());
        }
    }

    private function secondsUntil1AMUTC(): int
    {
        $now = Carbon::now('UTC');
        $next1AM = $now->copy()->startOfDay()->addHours(25);
        if ($now->hour < 1) {
            $next1AM = $now->copy()->startOfDay()->addHour();
        }
        return $next1AM->diffInSeconds($now);
    }

    public function getUserTargetCurrency(): string|null
    {
        if (request()->filled('currency')) {
            $targetCurrency = request()->input('currency');
        } elseif (request()->filled('country')) {
            $formattedCountry = str_replace(' ', '_', strtolower(request()->input('country')));
            $targetCurrency = self::$countryCurrencyMap[$formattedCountry];
        } else {
            $targetCurrency = null;
        }
        return $targetCurrency;
    }

    /**
     * @throws InvalidCurrencyException
     * @throws InvalidDateException
     * @throws RequestException
     * @throws InvalidArgumentException
     */
    public function getDailyExchangeDataFromExchangeApi($baseCurrency, array $exchangePairs): float|array
    {
        return ExchangeRate::shouldBustCache()->shouldCache(false)->exchangeRate($baseCurrency, $exchangePairs);
    }

    public static array $countryCurrencyMap = [
        'united_arab_emirates' => 'AED',
        'argentina' => 'ARS',
        'australia' => 'AUD',
        'bangladesh' => 'BDT',
        'bahrain' => 'BHD',
        'brazil' => 'BRL',
        'canada' => 'CAD',
        'switzerland' => 'CHF',
        'chile' => 'CLP',
        'china' => 'CNY',
        'colombia' => 'COP',
        'czech_republic' => 'CZK',
        'denmark' => 'DKK',
        'egypt' => 'EGP',
        'european_union' => 'EUR',
        'united_kingdom' => 'GBP',
        'ghana' => 'GHS',
        'hong_kong' => 'HKD',
        'hungary' => 'HUF',
        'indonesia' => 'IDR',
        'israel' => 'ILS',
        'india' => 'INR',
        'japan' => 'JPY',
        'kenya' => 'KES',
        'south_korea' => 'KRW',
        'kuwait' => 'KWD',
        'sri_lanka' => 'LKR',
        'mexico' => 'MXN',
        'malaysia' => 'MYR',
        'nigeria' => 'NGN',
        'norway' => 'NOK',
        'new_zealand' => 'NZD',
        'peru' => 'PEN',
        'philippines' => 'PHP',
        'pakistan' => 'PKR',
        'poland' => 'PLN',
        'qatar' => 'QAR',
        'romania' => 'RON',
        'russia' => 'RUB',
        'saudi_arabia' => 'SAR',
        'sweden' => 'SEK',
        'singapore' => 'SGD',
        'thailand' => 'THB',
        'turkey' => 'TRY',
        'tanzania' => 'TZS',
        'ukraine' => 'UAH',
        'united_states' => 'USD',
        'vietnam' => 'VND',
        'south_africa' => 'ZAR',
    ];

    public static array $countries = [
        'United Arab Emirates',
        'Argentina',
        'Australia',
        'Bangladesh',
        'Bahrain',
        'Brazil',
        'Canada',
        'Switzerland',
        'Chile',
        'China',
        'Colombia',
        'Czech Republic',
        'Denmark',
        'Egypt',
        'European Union',
        'United Kingdom',
        'Ghana',
        'Hong Kong',
        'Hungary',
        'Indonesia',
        'Israel',
        'India',
        'Japan',
        'Kenya',
        'South Korea',
        'Kuwait',
        'Sri Lanka',
        'Mexico',
        'Malaysia',
        'Nigeria',
        'Norway',
        'New Zealand',
        'Peru',
        'Philippines',
        'Pakistan',
        'Poland',
        'Qatar',
        'Romania',
        'Russia',
        'Saudi Arabia',
        'Sweden',
        'Singapore',
        'Thailand',
        'Turkey',
        'Tanzania',
        'Ukraine',
        'United States',
        'Vietnam',
        'South Africa',
    ];

    public static array $currentExchangeCurrencies = [
        'NGN',
        'GBP',
        'USD',
        'EUR',
    ];

    public static array $currencies = [
        'AED', // UAE Dirham
        'ARS', // Argentine Peso
        'AUD', // Australian Dollar
        'BDT', // Bangladeshi Taka
        'BHD', // Bahraini Dinar
        'BRL', // Brazilian Real
        'CAD', // Canadian Dollar
        'CHF', // Swiss Franc
        'CLP', // Chilean Peso
        'CNY', // Chinese Yuan
        'COP', // Colombian Peso
        'CZK', // Czech Koruna
        'DKK', // Danish Krone
        'EGP', // Egyptian Pound
        'EUR', // Euro
        'GBP', // British Pound Sterling
        'GHS', // Ghanaian Cedi
        'HKD', // Hong Kong Dollar
        'HUF', // Hungarian Forint
        'IDR', // Indonesian Rupiah
        'ILS', // Israeli Shekel
        'INR', // Indian Rupee
        'JPY', // Japanese Yen
        'KES', // Kenyan Shilling
        'KRW', // South Korean Won
        'KWD', // Kuwaiti Dinar
        'LKR', // Sri Lankan Rupee
        'MXN', // Mexican Peso
        'MYR', // Malaysian Ringgit
        'NGN', // Nigerian Naira
        'NOK', // Norwegian Krone
        'NZD', // New Zealand Dollar
        'PEN', // Peruvian Sol
        'PHP', // Philippine Peso
        'PKR', // Pakistani Rupee
        'PLN', // Polish Zloty
        'QAR', // Qatari Riyal
        'RON', // Romanian Leu
        'RUB', // Russian Ruble
        'SAR', // Saudi Riyal
        'SEK', // Swedish Krona
        'SGD', // Singapore Dollar
        'THB', // Thai Baht
        'TRY', // Turkish Lira
        'TZS', // Tanzanian Shilling
        'UAH', // Ukrainian Hryvnia
        'USD', // US Dollar
        'VND', // Vietnamese Dong
        'ZAR', // South African Rand
    ];

    public static array $currencySymbols = [
        'USD' => '$',     // US Dollar
        'EUR' => '€',     // Euro
        'GBP' => '£',     // British Pound
        'JPY' => '¥',     // Japanese Yen
        'CNY' => '¥',     // Chinese Yuan
        'INR' => '₹',     // Indian Rupee
        'AUD' => 'A$',    // Australian Dollar
        'CAD' => 'C$',    // Canadian Dollar
        'CHF' => 'CHF',   // Swiss Franc
        'NGN' => '₦',     // Nigerian Naira
        'ZAR' => 'R',     // South African Rand
        'BRL' => 'R$',    // Brazilian Real
        'SEK' => 'kr',    // Swedish Krona
        'NOK' => 'kr',    // Norwegian Krone
        'DKK' => 'kr',    // Danish Krone
        'RUB' => '₽',     // Russian Ruble
        'KRW' => '₩',     // South Korean Won
        'SGD' => 'S$',    // Singapore Dollar
        'HKD' => 'HK$',   // Hong Kong Dollar
        'MXN' => 'Mex$',  // Mexican Peso
        'MYR' => 'RM',    // Malaysian Ringgit
        'THB' => '฿',     // Thai Baht
        'IDR' => 'Rp',    // Indonesian Rupiah
        'PHP' => '₱',     // Philippine Peso
        'PLN' => 'zł',    // Polish Zloty
        'TRY' => '₺',     // Turkish Lira
        'AED' => 'د.إ',   // UAE Dirham
        'SAR' => '﷼',     // Saudi Riyal
        'ILS' => '₪',     // Israeli Shekel
        'KWD' => 'د.ك',   // Kuwaiti Dinar
        'EGP' => '£',     // Egyptian Pound
        'PKR' => '₨',     // Pakistani Rupee
    ];
}
