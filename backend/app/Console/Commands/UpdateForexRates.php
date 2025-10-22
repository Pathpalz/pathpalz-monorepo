<?php


namespace App\Console\Commands;

use Illuminate\Console\Command;
use App\Services\ForexService;

class UpdateForexRates extends Command
{
    protected $signature = 'forex:update';
    protected $description = 'Fetch latest forex rates and save to database';

    public function handle(ForexService $forexService)
    {
        $forexService->updateRates();
        $this->info('Forex rates updated successfully!');
    }
}
