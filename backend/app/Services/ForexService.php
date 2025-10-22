<?php

namespace App\Services;

use App\Models\ForexRate;
use Illuminate\Support\Facades\Http;

class ForexService
{
    public function updateRates()
    {

        $apiUrl = env('forexUrl');
        $apiKey = env('forexApi');



        $response = Http::get($apiUrl, [
            'api_key' => $apiKey,
            'base' => 'USD',
            'currencies' => 'EUR,INR,JPY'
        ]);

        if ($response->successful()) {
            $data = $response->json();

            if ($data['success'] ?? false) {
                ForexRate::create([
                    'base' => $data['base'],
                    'rates' => $data['rates'],
                    'timestamp' => $data['timestamp'],
                ]);
            }
        }
    }

    public function latestRates()
    {
        return ForexRate::latest()->first();
    }
}