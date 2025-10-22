<?php

namespace App\Console;

use App\Console\Commands\AuctionBidAutoCheckAndBidderCommand;
use App\Console\Commands\AuctionEndingSoonNotifyAuctionBiddersCommand;
use App\Console\Commands\AuctionStarterCommand;
use App\Console\Commands\DailyExchangeRateDataCommand;
use App\Console\Commands\PromptToAdminToPaySellerConfirmedPurchases;
use Illuminate\Console\Scheduling\Schedule;
use Illuminate\Foundation\Console\Kernel as ConsoleKernel;

class Kernel extends ConsoleKernel
{
    /**
     * Define the application's command schedule.
     *
     * @param Schedule $schedule
     * @return void
     */
    protected function schedule(Schedule $schedule): void
    {
         $schedule->command(AuctionStarterCommand::class)->everyMinute();
         $schedule->command(AuctionBidAutoCheckAndBidderCommand::class)->everyMinute();
         $schedule->command(AuctionEndingSoonNotifyAuctionBiddersCommand::class)->everyMinute();
         $schedule->command(DailyExchangeRateDataCommand::class)->dailyAt('01:00')->timezone('UTC');
         $schedule->command(PromptToAdminToPaySellerConfirmedPurchases::class)->dailyAt('06:00')->timezone('UTC');
         $schedule->command('forex:update')->dailyAt('00:00');
    }

    /**
     * Register the commands for the application.
     *
     * @return void
     */
    protected function commands()
    {
        $this->load(__DIR__.'/Commands');

        require base_path('routes/console.php');
    }
}
