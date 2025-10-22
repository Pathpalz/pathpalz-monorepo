<?php

namespace App\Console\Commands;

use App\Enums\AuctionBidStatusEnum;
use App\Enums\AuctionStatusEnum;
use App\Models\Auction;
use App\Models\AuctionBid;
use Illuminate\Console\Command;

class AuctionBidAutoCheckAndBidderCommand extends Command
{
    /**
     * The name and signature of the console command.
     *
     * @var string
     */
    protected $signature = 'palsync:auction-bid-auto-check-and-bidder';

    /**
     * The console command description.
     *
     * @var string
     */
    protected $description = 'This command will automatically place bid for buyers';

    public function handle(): void
    {
        $auctionIds = Auction::query()
            ->where('status', '=', AuctionStatusEnum::Active)
            ->select('id')
            ->pluck('id');

        foreach ($auctionIds as $auctionId) {
            $auction = Auction::query()->where('id', $auctionId)->first();
            if (($auction->end_time <= now()) || ($auction->reserve_price !== null && ($auction->highest_bid >= $auction->reserve_price))) {
                if ($auction->reserve_price !== null && ($auction->highest_bid >= $auction->reserve_price)) {
                    $highest_bid = AuctionBid::query()
                        ->where('auction_id', $auctionId)
                        ->orderBy('current_bid', 'desc')
                        ->limit(1)
                        ->first();
                    //TODO::Notify the winner
                }
                $auction->update(['status' => AuctionStatusEnum::Completed->value]);
                //TODO::Notify the admin
            } else {
                $auction_bids = AuctionBid::query()
                    ->where('auction_id', $auctionId)
                    ->where('auto_bid', true)
                    ->where('current_bid', '<', $auctionId->highest_bid)
                    ->get();

                foreach ($auction_bids as $auction_bid) {
                    $message = "You are outbid.";
                    if ($auction_bid->maximum_bid_amount > $auctionId->highest_bid) {
                        $currentBid = $auction_bid->current_bid + $auction_bid->bid_increment_amount;
                        if ($currentBid > $auction_bid->maximum_bid_amount) {
                            $currentBid = $auction_bid->maximum_bid_amount;
                        }
                        $auction_bid->update([
                            'current_bid' => $currentBid,
                            $auctionBidData['status'] = AuctionBidStatusEnum::Successful->value,
                        ]);

                        $message .= "We have increased your current bid to $currentBid";
                    } else {
                        $auction_bid->update([
                            $auctionBidData['status'] = AuctionBidStatusEnum::Outbid->value,
                        ]);
                        $message .= "Kindly increase your bidding maximum amount. Current bid is $auction_bid->current_bid";
                    }
                    //TODO::Send notification to user
                }
            }
        }
    }
}
