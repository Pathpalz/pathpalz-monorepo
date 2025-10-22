<?php

namespace App\Enums;

enum AuctionBidStatusEnum:string
{
    case Pending = 'pending';
    case Outbid = 'outbid';
    case Successful = 'successful';
    case Cancelled = 'cancelled';

    public function label(): string
    {
        return match ($this) {
            self::Pending => 'Pending',
            self::Outbid => 'Outbid',
            self::Successful => 'Successful',
            self::Cancelled => 'Cancelled',
        };
    }
}
