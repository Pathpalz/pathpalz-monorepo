<?php

namespace App\Enums;

enum AuctionConditionEnum:string
{
    case New = 'new';
    case Used = 'used';
    case LikeNew = 'like new';
    case Refurbished = 'refurbished';
    case InNeedOfRepair = 'in need of repair';

    public function label(): string
    {
        return match ($this) {
            self::New => 'New',
            self::Used => 'Used',
            self::LikeNew => 'Like New',
            self::Refurbished => 'Refurbished',
            self::InNeedOfRepair => 'In Need of Repair',
        };
    }
}
