<?php

namespace App\Notifications;

use App\Models\Order;
use App\Traits\CurrencyTrait;
use Illuminate\Bus\Queueable;
use Illuminate\Contracts\Queue\ShouldQueue;
use Illuminate\Notifications\Messages\MailMessage;
use Illuminate\Notifications\Notification;

class OrderCreatedNotification extends Notification implements ShouldQueue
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

        return (new MailMessage)
            ->subject('Order Created - Order #'.$this->order->order_number)
            ->view('Email.orders.created', [
                'order' => $this->order,
                'username' => $this->username,
                'currency' => $currency,
                'body' => "<p>Your order has been created successfully and is awaiting payment.</p>",
                'subBody' => "",
            ]);
    }

    public function toArray($notifiable)
    {
        return [
            'title' => 'Order Created',
            'body' => "Your order #{$this->order->order_number} has been created successfully and is awaiting payment.",
        ];
    }
}
