<?php

namespace App\Notifications;

use App\Models\Order;
use App\Traits\CurrencyTrait;
use Illuminate\Bus\Queueable;
use Illuminate\Contracts\Queue\ShouldQueue;
use Illuminate\Notifications\Messages\MailMessage;
use Illuminate\Notifications\Notification;
use Illuminate\Support\HtmlString;

class OrderDeliveredNotification extends Notification implements ShouldQueue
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
        $mailMessage->subject('Order Delivered - Order #'.$this->order->order_number)
            ->view('Email.orders.processed', [
                'order' => $this->order,
                'username' => $this->username,
                'currency' => $currency,
                'body' => "<p>Your order has been delivered successfully. Kindly check your order details below.</p>",
                'subBody' => "<p>Please note that you can return the product within 7 days. All return fees will be bear by the customer.</p>",
            ]);
        return $mailMessage;
    }

    public function toArray($notifiable)
    {
        return [
            'title' => 'Order Delivered - Order #'.$this->order->order_number,
            'body' => "Your order has been delivered successfully. Kindly check your order details #{$this->order->order_number}.",
        ];
    }
}
