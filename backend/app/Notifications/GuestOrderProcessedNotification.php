<?php

namespace App\Notifications;

use App\Models\Order;
use App\Traits\CurrencyTrait;
use Illuminate\Bus\Queueable;
use Illuminate\Contracts\Queue\ShouldQueue;
use Illuminate\Notifications\Messages\MailMessage;
use Illuminate\Notifications\Notification;
use Psr\Container\ContainerExceptionInterface;
use Psr\Container\NotFoundExceptionInterface;

class GuestOrderProcessedNotification extends Notification implements ShouldQueue
{
    use Queueable;
    use CurrencyTrait;

    public function __construct(protected Order $order, protected string $username, protected string $email)
    {}

    public function via($notifiable)
    {
        return ['mail'];
    }

    /**
     * @throws ContainerExceptionInterface
     * @throws NotFoundExceptionInterface
     */
    public function toMail($notifiable)
    {
        $currency = $this->order->items->first()->currency;
        if ($currency && array_key_exists($currency, self::$currencySymbols)) {
            $currency = self::$currencySymbols[$currency];
        }
        $mailMessage = new MailMessage;
        $mailMessage->subject('Order Processed - Order #'.$this->order->order_number)
            ->view('Email.orders.processed', [
                'order' => $this->order,
                'username' => $this->username,
                'currency' => $currency,
                'body' => "<p>Your order has been processed successfully.</p>",
                'subBody' => "<p>Has a guest user you can use the following link to check your order and track it:</p>
                            <p>".config()->get('app.frontend_url')."/orders/".$this->order->slug."?id=".$this->order->order_number."&guest=true&email=".$this->email. "</p>",
            ]);
        return $mailMessage;
    }
}
