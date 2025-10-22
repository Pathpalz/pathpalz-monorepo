<?php

namespace App\Notifications;

use App\Models\OrderItem;
use Illuminate\Bus\Queueable;
use Illuminate\Contracts\Queue\ShouldQueue;
use Illuminate\Notifications\Messages\MailMessage;
use Illuminate\Notifications\Notification;

class AdminReminderToPaySellerNotification extends Notification implements ShouldQueue
{
    use Queueable;

    protected string $name;
    public function __construct(protected OrderItem $item, protected string $seller)
    {
        $this->name = !is_null($this->item->product_id) ? $this->item->product->name : "Item Name N/A";
    }

    public function via($notifiable)
    {
        return ['mail', 'database'];
    }

    public function toMail($notifiable)
    {
        $mailMessage = new MailMessage;
        $mailMessage->subject('Reminder to Disburse Seller Payment')
            ->line('Hello '.$notifiable->first_name.' '.$notifiable->last_name.',')
            ->line('This is a gentle reminder to pay seller '.$this->seller.', their product payment for item:')
            ->line('Product: '.$this->name)
            ->line('Quantity: '.$this->item->quantity)
            ->line('Kind regards,')
            ->line('Palzync Ltd');
        return $mailMessage;
    }

    public function toArray($notifiable)
    {
        return [
            'title' => "Reminder to Disburse Seller Payment",
            'message' => "This is a gentle reminder to pay seller $this->seller, their product payment for item $this->name",
        ];
    }
}
