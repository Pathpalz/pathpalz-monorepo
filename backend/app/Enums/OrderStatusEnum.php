<?php

namespace App\Enums;

enum OrderStatusEnum: string
{
    case Processing = 'processing';
    case Confirmed = 'confirmed';
    case Paid = 'paid';
    case Shipped = 'shipped';
    case In_Transit = 'in transit';
    case Delivered_to_Customer = 'delivered to customer';
    case Completed = 'completed';
    case Delayed = 'delayed';
    case Cancelled = 'cancelled';
    case Returned = 'returned';
    case Created = 'created';

    public function label(): string
    {
        return match ($this) {
            self::Processing => 'Processing',
            self::Confirmed => 'Confirmed',
            self::Paid => 'Paid',
            self::Shipped => 'Shipped',
            self::In_Transit => 'In Transit',
            self::Delivered_to_Customer => 'Delivered to Customer',
            self::Completed => 'Completed',
            self::Delayed => 'Delayed',
            self::Cancelled => 'Cancelled',
            self::Returned => 'Returned',
            self::Created => 'Created',
        };
    }
}
