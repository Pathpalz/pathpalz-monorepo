<?php

namespace App\Services\Business;

use App\Enums\AuctionBidStatusEnum;
use App\Enums\AuctionStatusEnum;
use App\Http\Requests\ListAuctionBidRequest;
use App\Http\Requests\ListAuctionRequest;
use App\Http\Requests\SetBidAmountRequest;
use App\Http\Requests\StoreBidRequest;
use App\Http\Requests\UpdateBidRequest;
use App\Models\Auction;
use App\Models\AuctionBid;
use App\Models\AuctionBidHistory;
use App\Services\AuctionService;
use App\Traits\DBQueryTrait;
use App\Traits\GetAuthUserProfileTrait;
use Exception;
use Illuminate\Database\Eloquent\Builder;
use Illuminate\Database\Eloquent\Model;
use Illuminate\Support\Str;
use Spatie\MediaLibrary\MediaCollections\Exceptions\FileDoesNotExist;
use Spatie\MediaLibrary\MediaCollections\Exceptions\FileIsTooBig;

class BusinessAuctionBidService
{
    use GetAuthUserProfileTrait;
    use DBQueryTrait;

    /**
     * @throws Exception
     */
    public function placeBid(StoreBidRequest $request, Auction $auction): array
    {
        $auctionBidData = [];
        if ($request->has('auto_bid') && $request->input('auto_bid')) {
            $auctionBidData['auto_bid'] = $request->input('auto_bid');
            $auctionBidData['maximum_bid_amount'] = $request->input('maximum_bid_amount');
            $auctionBidData['bid_increment_amount'] = $request->input('bid_increment_amount');
        }

        $statusMessage = '';
        $this->setCurrentBid($request, $auction, $auctionBidData, $statusMessage);

        $auctionBidData['slug'] = Str::uuid();
        $auctionBidData['auction_id'] = $auction->id;
        $auctionBidData['user_id'] = request()->user['id'];


        $auctionBid = AuctionBid::create($auctionBidData);
        $auctionBid->refresh();
        AuctionBidHistory::create([
            'amount' => $auctionBid->current_bid,
            'auction_bid_id' => $auctionBid->id,
        ]);

        $this->checkAuctionWinner($auctionBid, $auction, $statusMessage);
        return [$auctionBid, $statusMessage];
    }

    /**
     * @throws Exception
     */
    public function update(UpdateBidRequest $request, AuctionBid $auctionBid): array
    {
        $auctionBidData = [];
        if ($request->input('auto_bid')) {
            $auctionBidData['auto_bid'] = $request->input('auto_bid');
            $auctionBidData['maximum_bid_amount'] = $request->input('maximum_bid_amount');
            $auctionBidData['bid_increment_amount'] = $request->input('bid_increment_amount');
        } else {
            throw new Exception("Kindly set auto bid to true to update auto bid Values");
        }
        $auctionService = new AuctionService();
        $auction = $auctionService->findByIdOrUuid($auctionBid->auction_id);

        if ($auction->status === AuctionStatusEnum::Completed->value) {
            throw new Exception('Auction has been completed and closed');
        }
        if ($auction->status === AuctionStatusEnum::Cancelled->value)
        {
            throw new Exception('Auction has been cancelled');
        }
        $statusMessage = '';

        if ($request->has('current_bid') && !is_null($request->input('current_bid'))) {
            $this->setCurrentBid($request, $auction, $auctionBidData, $statusMessage);
            AuctionBidHistory::create([
                'amount' => $auctionBidData['current_bid'],
                'auction_bid_id' => $auctionBid->id,
            ]);
        } else {
            $statusMessage = 'Your bid auto values is updated successfully';
        }

        $auctionBid->update($auctionBidData);
        $this->checkAuctionWinner($auctionBid, $auction, $statusMessage);
        return [$auctionBid, $statusMessage];
    }

    /**
     * @throws FileDoesNotExist
     * @throws FileIsTooBig
     * @throws Exception
     */
    public function setBidAmount(SetBidAmountRequest $request, AuctionBid $auctionBid): array
    {
        $auctionService = new AuctionService();
        $auction = $auctionService->findByIdOrUuid($auctionBid->auction_id);

        if ($auction->status === AuctionStatusEnum::Completed->value) {
            throw new Exception('Auction has been completed and closed');
        }
        if ($auction->status === AuctionStatusEnum::Cancelled->value)
        {
            throw new Exception('Auction has been cancelled');
        }

        $currentBid = $request->input('amount');
        if ($currentBid < $auction->starting_bid) {
            if (!is_null($auctionBid->maximum_bid_amount) &&
                !is_null($auctionBid->bid_increment_amount) &&
                ($auctionBid->maximum_bid_amount > $auction->starting_bid) &&
                ($auctionBid->maximum_bid_amount > $currentBid)
            ) {
                $currentBid = $currentBid + $auctionBid->bid_increment_amount;
                if ($currentBid > $auctionBid->maximum_bid_amount) {
                    $currentBid = $auctionBid->maximum_bid_amount;
                }
            } else {
                throw new Exception('Set bid amount is less than starting bid price, increase your bid amount or update your auto bid values');
            }
        }
        $auction->refresh();

        $auctionBidData = [];
        if ($currentBid < $auction->highest_bid) {
            $auctionBidData['status'] = AuctionBidStatusEnum::Outbid->value;
            $statusMessage = "You are outbid, kindly set a new amount to stay in the winning range";
        } else {
            $auctionBidData['status'] = AuctionBidStatusEnum::Successful->value;
            $statusMessage = "Your bid is successful";
        }
        $auctionBidData['current_bid'] = $currentBid;
        $auctionBid->update($auctionBidData);
        AuctionBidHistory::create([
            'amount' => $currentBid,
            'auction_bid_id' => $auctionBid->id,
        ]);
        $this->checkAuctionWinner($auctionBid, $auction, $statusMessage);
        return [$auctionBid, $statusMessage];
    }

    public function findByIdOrUuid($auctionBidId)
    {
        return AuctionBid::query()->where('id', $auctionBidId)
            ->orWhere('slug', $auctionBidId)
            ->whereHas('auction', function (Builder $query) {
                $query->where('business_id', request()->user['id']);
            })
            ->with(['auction', 'histories'])
            ->first();
    }

    public function getAll(ListAuctionBidRequest $request, $auctionId): object
    {
        $perPage = $request->query('per_page', 15);

        return AuctionBid::query()->where('auction_id', $auctionId)->paginate($perPage);
    }

    private function checkAuctionWinner(AuctionBid $auctionBid, Auction $auction, &$statusMessage): void
    {
        if (!is_null($auction->winner)) {
            $auctionBid->update(['status' => AuctionBidStatusEnum::Cancelled->value]);
            $statusMessage .= "A winner exists for the auction, your bid has been cancelled. The auction is completed and closed.";
        }
        if (is_null($auction->winner) &&
            !is_null($auction->reserve_price) &&
            ($auctionBid->current_bid >= $auction->reserve_price) &&
            ($auction->highest_bid < $auctionBid->current_bid)
        ) {
            $auctionBid->update(['bid_winner' => true]);
            $auction->update(['status' => AuctionStatusEnum::Completed->value]);
            $statusMessage .= "Hurray, you're the auction winner. Auction is now completed and closed";
        }
    }

    /**
     * @param StoreBidRequest|UpdateBidRequest $request
     * @param Auction|null $auction
     * @param array $auctionBidData
     * @param string $statusMessage
     * @return void
     * @throws Exception
     */
    protected function setCurrentBid(StoreBidRequest|UpdateBidRequest $request, ?Auction $auction, array &$auctionBidData, string &$statusMessage): void
    {
        $currentBid = $request->input('current_bid');
        if ($currentBid < $auction->starting_bid) {
            if ($request->input('auto_bid') &&
                ($request->input('maximum_bid_amount') > $auction->starting_bid) &&
                ($request->input('maximum_bid_amount') > $currentBid)
            ) {
                $currentBid = $currentBid + $request->input('bid_increment_amount');
                if ($currentBid > $request->input('maximum_bid_amount')) {
                    $currentBid = $request->input('maximum_bid_amount');
                }
            } else {
                throw new Exception('Current bid is less than starting bid price');
            }
        }
        $auction->refresh();

        if ($currentBid < $auction->highest_bid) {
            $auctionBidData['status'] = AuctionBidStatusEnum::Outbid->value;
            $statusMessage = "You are outbid, kindly set a new amount to stay in the winning range";
        } else {
            $auctionBidData['status'] = AuctionBidStatusEnum::Successful->value;
            $statusMessage = "Your bid is successful";
        }
        $auctionBidData['current_bid'] = $currentBid;
    }
}
