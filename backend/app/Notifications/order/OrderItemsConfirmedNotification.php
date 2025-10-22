<?php

namespace App\Notifications\order;

use App\Models\Order;
use App\Models\OrderItem;
use App\Traits\CurrencyTrait;
use Illuminate\Bus\Queueable;
use Illuminate\Contracts\Queue\ShouldQueue;
use Illuminate\Notifications\Messages\MailMessage;
use Illuminate\Notifications\Notification;

class OrderItemsConfirmedNotification extends Notification implements ShouldQueue
{
    use Queueable;
    use CurrencyTrait;

    public function __construct(protected Order $order, protected OrderItem $item, protected string $username, protected bool $isAgeRestricted)
    {
    }

    public function via($notifiable)
    {
        return ['mail', 'database'];
    }

    public function toMail($notifiable)
    {
        $currency = $this->item->currency;
        if (array_key_exists($currency, self::$currencySymbols)) {
            $currency = self::$currencySymbols[$currency];
        }
        if (!is_null($this->item->variation_id)) {
            $imageUrl = $this->item->variation->image->first()['url'];
        } elseif (!is_null($this->item->giftCardOrder)) {
            $imageUrl = $this->item->giftCardOrder->giftCard->image->first()['url'];
        } else {
            $imageUrl = $this->item->product->image->first()['url'];
        }
        $mailMessage = new MailMessage;
        $name = !is_null($this->item->product_id) ? $this->item->product->name : $this->item->giftCardOrder->giftCard->name;
        $mailMessage->subject('Your Order Has Been Confirmed and Is Now Being Fulfilled')
            ->view('Email.orders.confirmed', [
                'order' => $this->order,
                'item' => $this->item,
                'name' => $name,
                'currency' => $currency,
                'username' => $this->username,
                'isAgeRestricted' => $this->isAgeRestricted,
                'imageUrl' => $imageUrl,
                'body' => "Thank you for your order! We’ll notify you as soon as your item(s) have been dispatched.
            You can view the status of your order or make changes to it by visiting Your Orders on the Palzync platform.",
            ]);
        return $mailMessage;
    }

    public function toArray($notifiable)
    {
        return [
            'title' => "Order Confirmed!",
            'message' => "The seller has confirmed your order and is now processing it. You’ll be updated once your item is shipped",
        ];
    }
}
