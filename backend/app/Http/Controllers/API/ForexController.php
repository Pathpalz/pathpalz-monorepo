<?php

namespace App\Http\Controllers\API;


use App\Http\Controllers\Controller;
use App\Services\ForexService;
use Illuminate\Http\JsonResponse;


class ForexController extends Controller
{
    protected $forexService;

    public function __construct(ForexService $forexService)
    {
        $this->forexService = $forexService;
    }

    public function getRates(): JsonResponse
    {
        $rates = $this->forexService->latestRates();

        if (!$rates) {
            return response()->json(['message' => 'No forex data available'], 404);
        }

        return response()->json(['data' => $rates]);
    }
}