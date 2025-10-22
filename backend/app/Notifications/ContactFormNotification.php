<?php

namespace App\Notifications;

use Illuminate\Bus\Queueable;
use Illuminate\Contracts\Queue\ShouldQueue;
use Illuminate\Notifications\Messages\MailMessage;
use Illuminate\Notifications\Notification;
use Illuminate\Support\HtmlString;

class ContactFormNotification extends Notification implements ShouldQueue
{
    use Queueable;

    /**
     * Create a new notification instance.
     *
     * @return void
     */
    public function __construct(protected string $form_name, protected string $form_email,
                                protected string $form_subject, protected string $form_message)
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
            ->subject('New Contact Form Submission')
            ->line(new HtmlString("<b>Name</b>: {$this->form_name}"))
            ->line(new HtmlString("<b>Email</b>: {$this->form_email}"))
            ->line(new HtmlString("<b>Subject</b>: {$this->form_subject}"))
            ->line(new HtmlString("<b>Message</b>: {$this->form_message}"))
            ->replyTo($this->form_email, $this->form_name)
            ->line('Thank you for using our application!');
    }
}
