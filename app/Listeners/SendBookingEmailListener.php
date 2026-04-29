<?php

namespace App\Listeners;

use App\Events\PaymentCompleted;
use App\Jobs\SendBookingEmail;

class SendBookingEmailListener
{
    public function handle(PaymentCompleted $event): void
    {
        $booking = $event->booking->loadMissing('user');

        if ($booking->user?->email) {
            SendBookingEmail::dispatch($booking->id, $booking->user->email);
        }
    }
}
