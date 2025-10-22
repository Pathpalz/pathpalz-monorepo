<?php

namespace App\Console\Commands;

use App\Enums\AuctionStatusEnum;
use App\Models\Auction;
use App\Models\AuctionBid;
use Illuminate\Console\Command;

class AuctionStarterCommand extends Command
{
    /**
     * The name and signature of the console command.
     *
     * @var string
     */
    protected $signature = 'palsync:auction-starter';

    /**
     * The console command description.
     *
     * @var string
     */
    protected $description = 'This command checks for auction start time and start auction and set status as active';

    /**
     * Execute the console command.
     *
     * @return void
     */
    public function handle(): void
    {
        $auctionIds = Auction::query()
            ->where('status', '=', AuctionStatusEnum::Pending)
            ->whereRaw("DATE_FORMAT(start_time, '%y-%m-%d %h:%m') = ?", [now()->format('Y-m-d H:i')])
            ->select('id')
            ->pluck('id');

        Auction::query()->whereIn('id', $auctionIds)->update(['status' => AuctionStatusEnum::Active->value]);

        $bidders = AuctionBid::query()
            ->whereIn('auction_id', $auctionIds)
            ->select('user_id')
            ->pluck('user_id');

        //TODO send notification to users
    }
}
