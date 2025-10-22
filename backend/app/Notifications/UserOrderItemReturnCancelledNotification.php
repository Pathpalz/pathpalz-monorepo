<?php

namespace App\Notifications;

use App\Models\OrderItem;
use App\Models\OrderReturn;
use Illuminate\Bus\Queueable;
use Illuminate\Contracts\Queue\ShouldQueue;
use Illuminate\Notifications\Messages\MailMessage;
use Illuminate\Notifications\Notification;
use Illuminate\Queue\SerializesModels;
use Illuminate\Support\HtmlString;

class UserOrderItemReturnCancelledNotification extends Notification implements ShouldQueue
{
    use Queueable;
    use SerializesModels;

    /**
     * Create a new notification instance.
     *
     * @return void
     */
    public function __construct(protected OrderItem $orderItem, protected OrderReturn $orderReturn)
    {}

    /**
     * Get the notification's delivery channels.
     *
     * @param  mixed  $notifiable
     * @return array
     */
    public function via($notifiable)
    {
        return ['mail', 'database'];
    }

    /**
     * Get the mail representation of the notification.
     *
     * @param  mixed  $notifiable
     * @return \Illuminate\Notifications\Messages\MailMessage
     */
    public function toMail($notifiable)
    {
        return (new MailMessage)
            ->subject('Order Item Return Cancelled.')
            ->line("Hello {$notifiable->name},")
            ->line("You have cancelled a return for order item {$this->orderItem->product->name},
            with order number {$this->orderItem->order->order_number}. Order return details below:")
            ->line(new HtmlString("<p><b>Reason:</b> {$this->orderReturn->reason}</p>
                        <p><b>Comment:</b> {$this->orderReturn->comment}</p>"))
            ->line("No further action is required.")
            ->line('Thank you for using our application!');
    }

    /**
     * Get the array representation of the notification.
     *
     * @param  mixed  $notifiable
     * @return array
     */
    public function toArray($notifiable)
    {
        return [
            'title' => "Order Item Return Cancelled",
            'message' => "You have cancelled a return for order item {$this->orderItem->product->name},
            with order number {$this->orderItem->order->order_number}. No further action is required.",
        ];
    }
}
