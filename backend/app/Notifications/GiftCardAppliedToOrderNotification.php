<?php

namespace App\Notifications;

use App\Models\Order;
use Illuminate\Bus\Queueable;
use Illuminate\Contracts\Queue\ShouldQueue;
use Illuminate\Notifications\Messages\MailMessage;
use Illuminate\Notifications\Notification;
use Illuminate\Queue\SerializesModels;
use Illuminate\Support\HtmlString;

class GiftCardAppliedToOrderNotification extends Notification implements ShouldQueue
{
    use Queueable;
    use SerializesModels;

    public function __construct(protected Order $order, protected string $username)
    {}

    public function via($notifiable)
    {
        return ['mail', 'database'];
    }

    public function toMail($notifiable)
    {
        $mailMessage = new MailMessage;
        $mailMessage->subject('Gift Card Applied to Order #'.$this->order->order_number)
            ->line('Hello '.$this->username.',')
            ->line('Your order total amount has been updated with gift card amount. Check details below:')
            ->line(new HtmlString('<b>Gift Card Amount:</b> '.$this->order->gift_card_amount))
            ->line(new HtmlString('<b>New Order Total:</b> '.$this->order->currency.' '.$this->order->total_price))
            ->line('Thank you for using our application!');
        return $mailMessage;
    }

    public function toArray($notifiable)
    {
        return [
            'title' => "Gift Card Applied to Order #'.{$this->order->order_number}",
            'message' => "Your order total amount has been updated with gift card amount: {$this->order->gift_card_amount}.",
        ];
    }
}
