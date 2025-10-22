<?php

namespace App\Notifications;

use App\Models\Order;
use App\Traits\CurrencyTrait;
use Illuminate\Bus\Queueable;
use Illuminate\Contracts\Queue\ShouldQueue;
use Illuminate\Notifications\Messages\MailMessage;
use Illuminate\Notifications\Notification;

class OrderCancelledNotification extends Notification implements ShouldQueue
{
    use Queueable;
    use CurrencyTrait;

    public function __construct(protected Order $order, protected string $username)
    {}

    public function via($notifiable)
    {
        return ['mail', 'database'];
    }

    public function toMail($notifiable)
    {
        $currency = $this->order->items->first()->currency;
        if ($currency && array_key_exists($currency, self::$currencySymbols)) {
            $currency = self::$currencySymbols[$currency];
        }
        $mailMessage = new MailMessage;
        $mailMessage->subject('Order Canceled - Order #'.$this->order->order_number)
            ->view('Email.orders.processed', [
                'order' => $this->order,
                'username' => $this->username,
                'currency' => $currency,
                'body' => "<p>Your order has been canceled.</p>",
                'subBody' => "<p>If you have any questions or concerns, please do not hesitate to contact us.</p>",
            ]);
        return $mailMessage;
    }

    public function toArray($notifiable)
    {
        return [
            'title' => 'Order Canceled - Order #'.$this->order->order_number,
            'body' => "Your order has been canceled #{$this->order->order_number}.",
        ];
    }
}
