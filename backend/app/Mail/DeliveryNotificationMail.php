<?php

namespace App\Mail;

use Illuminate\Bus\Queueable;
use Illuminate\Mail\Mailable;
use Illuminate\Queue\SerializesModels;

class DeliveryNotificationMail extends Mailable
{
    use Queueable, SerializesModels;

    public $delivery;
    public $driver;

    /**
     * Create a new message instance.
     *
     * @param array $delivery Delivery details.
     * @param \App\Models\User $driver Driver receiving the email.
     */
    public function __construct($delivery, $driver)
    {
        $this->delivery = $delivery;
        $this->driver = $driver;
    }

    /**
     * Build the message.
     */
  public function build()
{
    return $this->subject('New Delivery Request in Your City')
                ->view('Email.deliveryNotification', [
                    'delivery' => $this->delivery,
                    'driver' => $this->driver
                ]);
}


}
