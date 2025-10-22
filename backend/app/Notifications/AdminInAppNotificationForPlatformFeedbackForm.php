<?php

namespace App\Notifications;

use Illuminate\Bus\Queueable;
use Illuminate\Contracts\Queue\ShouldQueue;
use Illuminate\Notifications\Messages\MailMessage;
use Illuminate\Notifications\Notification;
use Illuminate\Support\HtmlString;

class AdminInAppNotificationForPlatformFeedbackForm extends Notification implements ShouldQueue
{
    use Queueable;

    /**
     * Create a new notification instance.
     *
     * @return void
     */
    public function __construct(protected string $name, protected int $rating, protected string $comment)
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
            ->subject('New Platform Feedback Form Submission')
            ->line(new HtmlString("<b>Name</b>: {$this->form_name}"))
            ->line(new HtmlString("<b>Rating</b>: {$this->form_rating} star(s)"))
            ->line(new HtmlString("<b>Comment</b>: {$this->form_comment}"))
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
            'title' => "New Platform Feedback Form Submission",
            'message' => "Name: {$this->name}. Rating: {$this->rating}. Comment: {$this->comment}",
        ];
    }
}
