<?php

namespace App\Notifications\order;

use App\Models\Order;
use App\Models\OrderItem;
use App\Traits\CurrencyTrait;
use Illuminate\Bus\Queueable;
use Illuminate\Contracts\Queue\ShouldQueue;
use Illuminate\Notifications\Messages\MailMessage;
use Illuminate\Notifications\Notification;

class OrderItemsCompletedNotification extends Notification implements ShouldQueue
{
    use Queueable;
    use CurrencyTrait;

    protected string $name;

    public function __construct(protected Order $order, protected OrderItem $item, protected string $username)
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
        $mailMessage->subject('Your Order Has Arrived! Please Share Your Feedback')
            ->view('Email.orders.others', [
                'order' => $this->order,
                'item' => $this->item,
                'name' => $this->name,
                'currency' => $currency,
                'username' => $this->username,
                'isAgeRestricted' => false,
                'imageUrl' => $imageUrl,
                'title' => "Order Cancelled!",
                'body' => "We’re excited to inform you that your order for {$this->name} has been successfully delivered! We hope you're enjoying your new purchase
                            <p>We’d love to hear your thoughts! Please take a moment to leave a review and provide feedback on your experience. Your feedback helps us and the seller improve.</p>",
                'subBody' => "<hr><p>Leave a Review: <a href='https://palzync-frontend.vercel.app/' style='text-decoration: none'>Review & Feedback.</a></p>",
            ]);
        return $mailMessage;
    }

    public function toArray($notifiable)
    {
        return [
            'title' => "Your Order Has Been Delivered!",
            'message' => "We hope you’re happy with your purchase! Please take a moment to leave a review and share your feedback with the seller. Order Item: {$this->name}, Order Number: {$this->order->order_number}",
        ];
    }
}
