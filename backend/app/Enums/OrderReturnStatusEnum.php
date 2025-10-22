<?php

namespace App\Enums;

enum OrderReturnStatusEnum:string
{
    case Pending = 'pending';
    case Processing = 'processing';
    case Cancelled = 'cancelled';
    case Accepted = 'accepted';
    case Rejected = 'rejected';
    case Under_Inspection = 'under inspection';
    case Returned = 'returned';
    case Returning = 'returning';
    case Created = 'created';


    public function label(): string
    {
        return match ($this) {
            self::Processing => 'Processing',
            self::Pending => 'Pending',
            self::Cancelled => 'Cancelled',
            self::Accepted => 'Accepted',
            self::Rejected => 'Rejected',
            self::Under_Inspection => 'Under Inspection',
            self::Returned => 'Returned',
            self::Returning => 'Returning',
            self::Returning => 'Created',
        };
    }
}
