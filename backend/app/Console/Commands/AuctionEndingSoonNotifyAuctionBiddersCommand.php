<?php

namespace App\Console\Commands;

use App\Enums\AuctionStatusEnum;
use Illuminate\Console\Command;
use Illuminate\Support\Facades\DB;

class AuctionEndingSoonNotifyAuctionBiddersCommand extends Command
{
    /**
     * The name and signature of the console command.
     *
     * @var string
     */
    protected $signature = 'palsync:auction-ending-soon-notify-auction-bidders';

    /**
     * The console command description.
     *
     * @var string
     */
    protected $description = 'This command checks if auction ending soon and send notification to auction bidders';

    /**
     * Execute the console command.
     *
     * @return int
     */
    public function handle(): void
    {
        $timeFrames = [
            '1 hour' => 60,
            '30 minutes' => 30,
            '15 minutes' => 15,
            '5 minutes' => 5,
        ];

        foreach ($timeFrames as $label => $minutes) {
            $this->notifyBidders($label, $minutes);
        }
    }

    private function notifyBidders(string $label, int $minutes): void
    {
        $startRange = now()->addMinutes($minutes - 2);
        $endRange = now()->addMinutes($minutes + 2);

        $ending_auctions = DB::table('auctions')
            ->where('status', AuctionStatusEnum::Active->value)
            ->whereBetween('end_time', [$startRange, $endRange])
            ->get();

        if ($ending_auctions->isNotEmpty()) {
            foreach ($ending_auctions as $auction) {
                $bidders = DB::table('auction_bids')
                    ->where('auction_id', $auction->id)
                    ->get();

                //TODO::Notify bidders and admin
            }
        }

        $starting_auctions = DB::table('auctions')
            ->where('status', AuctionStatusEnum::Pending->value)
            ->whereBetween('start_time', [$startRange, $endRange])
            ->get();

        if ($starting_auctions->isNotEmpty()) {
            foreach ($starting_auctions as $auction) {
                $bidders = DB::table('auction_bids')
                    ->where('auction_id', $auction->id)
                    ->get();

                //TODO::Notify bidders and admin
            }
        }
    }
}
