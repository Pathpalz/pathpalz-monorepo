<?php

namespace App\Notifications;

use App\Models\Order;
use App\Traits\CurrencyTrait;
use Illuminate\Bus\Queueable;
use Illuminate\Contracts\Queue\ShouldQueue;
use Illuminate\Notifications\Messages\MailMessage;
use Illuminate\Notifications\Notification;
use Illuminate\Support\HtmlString;

class OrderShippedNotification extends Notification implements ShouldQueue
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
        $mailMessage->subject('Order Shipped - Order #'.$this->order->order_number)
            ->view('Email.orders.processed', [
                'order' => $this->order,
                'username' => $this->username,
                'currency' => $currency,
                'body' => "<p>Your order has been shipped successfully.</p>",
                'subBody' => "<p>Expect your order to arrive at the estimated delivery date.</p>
                                <p>If you have any questions or concerns, please don't hesitate to contact us.</p>",
            ]);
        return $mailMessage;
    }

    public function toArray($notifiable)
    {
        return [
            'title' => 'Order Shipped',
            'body' => "Your order #{$this->order->order_number} has been shipped.",
        ];
    }
}
