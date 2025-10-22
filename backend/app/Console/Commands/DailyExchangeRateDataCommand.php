<?php

namespace App\Console\Commands;

use App\Models\CurrencyRate;
use AshAllenDesign\LaravelExchangeRates\Exceptions\InvalidCurrencyException;
use AshAllenDesign\LaravelExchangeRates\Exceptions\InvalidDateException;
use Illuminate\Console\Command;
use App\Traits\CurrencyTrait;
use Illuminate\Http\Client\RequestException;
use Illuminate\Support\Facades\Log;
use Psr\SimpleCache\InvalidArgumentException;

class DailyExchangeRateDataCommand extends Command
{
    use CurrencyTrait;
    /**
     * The name and signature of the console command.
     *
     * @var string
     */
    protected $signature = 'palsync:daily-exchange-rate-data';

    /**
     * The console command description.
     *
     * @var string
     */
    protected $description = 'Command description';
    public function handle(): void
    {
        foreach ($this::$currentExchangeCurrencies as $baseCurrency) {
            $exchangePairs = array_values(array_diff($this::$currentExchangeCurrencies, [$baseCurrency]));
            try {
                $result = $this->getDailyExchangeDataFromExchangeApi($baseCurrency, $exchangePairs);
                if ($result) {
                    foreach ($result as $currency => $rate) {
                        CurrencyRate::query()->updateOrCreate(['from' => $baseCurrency, 'to' => $currency], ['rate' => $rate]);
                        $this->cacheDailyCurrencyRateData($baseCurrency, $currency, $rate);
                    }
                }
            } catch (InvalidCurrencyException|InvalidDateException|RequestException $e) {
                Log::error($e->getMessage());
            } catch (InvalidArgumentException $e) {
                Log::error($e->getMessage());
            }
            sleep(3);
        }
        Log::info("Daily Exchange Rate Data Fetched And Cached: ".now()->format('Y-m-d H:i:s'));
    }
}
