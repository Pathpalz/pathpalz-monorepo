<?php

namespace App\Notifications\order;

use App\Models\Order;
use App\Models\OrderItem;
use App\Traits\CurrencyTrait;
use Illuminate\Bus\Queueable;
use Illuminate\Contracts\Queue\ShouldQueue;
use Illuminate\Notifications\Messages\MailMessage;
use Illuminate\Notifications\Notification;

class OrderItemsCancelledNotification extends Notification implements ShouldQueue
{
    use Queueable;
    use CurrencyTrait;

    protected string $name;

    public function __construct(protected Order $order, protected OrderItem $item, protected string $username, protected string|null $reason = null)
    {
        $this->name = !is_null($this->item->product_id) ? $this->item->product->name : $this->item->giftCardOrder->giftCard->name;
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
        $mailMessage->subject('Order Items Cancelled - Order #'.$this->order->order_number)
            ->view('Email.orders.others', [
                'order' => $this->order,
                'item' => $this->item,
                'name' => $this->name,
                'currency' => $currency,
                'username' => $this->username,
                'isAgeRestricted' => false,
                'imageUrl' => $imageUrl,
                'title' => "Order Cancelled!",
                'body' => "Your order items have been cancelled. You will get a refund as soon as possible.",
                'subBody' => "<hr><p>Reason: {$this->reason}</p><p>If you have other items in this order that are confirmed those items will be delivered.</p>
                    <p>Total Order Price: {$currency}{$this->order->total_price}</p>
                    <p>If you have any questions or concerns, please do not hesitate to contact us.</p>",
            ]);
        return $mailMessage;
    }

    public function toArray($notifiable)
    {
        return [
            'title' => "Order Cancelled!",
            'message' => "The seller has cancelled your order item - {$this->name}. You will receive a refund as soon as possible.",
        ];
    }
}
