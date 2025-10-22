<?php

namespace App\Notifications;

use App\Models\OrderItem;
use App\Traits\CurrencyTrait;
use Illuminate\Bus\Queueable;
use Illuminate\Contracts\Queue\ShouldQueue;
use Illuminate\Notifications\Messages\MailMessage;
use Illuminate\Notifications\Notification;
use Illuminate\Support\HtmlString;

class OrderMadeByBuyerNotificationToSeller extends Notification implements ShouldQueue
{
    use Queueable;
    use CurrencyTrait;

    protected string $name;

    public function __construct(protected OrderItem $item, private readonly string $buyer_name)
    {
        $this->name = !is_null($item->product_id) ? $item->product->name : $item->giftCardOrder->giftCard->name;
    }

    public function via($notifiable)
    {
        return ['mail', 'database'];
    }

    public function toMail($notifiable)
    {
        $mailMessage = new MailMessage;
        $url = url(config('app.frontend_url'));
        $username = $this->item->product->business->first_name.' '.$this->item->product->business->first_name;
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

        $html = "<div style='display: flex; align-items: center; margin-bottom: 15px; padding-bottom: 15px; border-bottom: 1px solid #eee;'>
        <img src='". $imageUrl ."' alt='". $this->name. "' style='width: 80px; height: 80px; margin-right: 15px; object-fit: cover; border-radius: 4px;'>
        <div style='flex-grow: 1;'>
            <p style='color: #666; font-size: 0.9em;'>".$this->name."</p>
            <p style='color: #666; font-size: 0.9em;'>Quantity: ". $this->item->quantity ."</p>
            <p style='color: #666; font-size: 0.9em;'>Customer: ". $this->buyer_name ."</p>
            <p style='color: #666; font-size: 0.9em;'>Price: ". $currency. " ".number_format($this->item->price - $this->item->discounted_amount, 2)."</p>
        </div>
    </div>";

        $mailMessage->subject('New Order Notification: Action Required')
            ->line('Hello '.$username.',')
            ->line('Great news! You’ve received a new order for one of your products')
            ->line('Order Details:')
            ->line(new HtmlString($html))
            ->line(new HtmlString("<span>Please <a href='{$url}'>log in</a> to your Palzync account to review the order and take the necessary actions to process and fulfill the request"))
            ->line('If you have any questions or need assistance, feel free to reach out to our support team.')
            ->line('Thank you for selling with Palzync!')
            ->line('Kind regards,')
            ->line('Palzync Ltd');
        return $mailMessage;
    }

    public function toArray($notifiable)
    {
        return [
            'title' => "New Order Received!",
            'message' => "A customer has placed an order for your product {$this->name}. Please review the details and proceed with fulfillment",
        ];
    }
}
