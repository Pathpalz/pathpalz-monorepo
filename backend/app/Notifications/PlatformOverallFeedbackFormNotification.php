<?php

namespace App\Notifications;

use Illuminate\Bus\Queueable;
use Illuminate\Contracts\Queue\ShouldQueue;
use Illuminate\Notifications\Messages\MailMessage;
use Illuminate\Notifications\Notification;
use Illuminate\Support\HtmlString;

class PlatformOverallFeedbackFormNotification extends Notification
{
    use Queueable;

    public function __construct(protected string $form_name, protected string $form_rating, protected string $form_comment)
    {}

    /**
     * Get the notification's delivery channels.
     *
     * @param  mixed  $notifiable
     * @return array
     */
    public function via($notifiable)
    {
        return ['mail'];
    }

    public function toMail($notifiable)
    {
        return (new MailMessage)
            ->subject('New Platform Feedback Form Submission')
            ->line(new HtmlString("<b>Name</b>: {$this->form_name}"))
            ->line(new HtmlString("<b>Rating</b>: {$this->form_rating} star(s)"))
            ->line(new HtmlString("<b>Comment</b>: {$this->form_comment}"))
            ->line('Thank you for using our application!');
    }
}
