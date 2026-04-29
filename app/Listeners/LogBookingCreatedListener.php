<?php

namespace App\Listeners;

use App\Events\BookingCreated;
use Illuminate\Support\Facades\Log;

class LogBookingCreatedListener
{
    public function handle(BookingCreated $event): void
    {
        Log::info('Booking created event fired', [
            'booking_id' => $event->booking->id,
            'user_id' => $event->booking->user_id,
            'show_id' => $event->booking->show_id,
        ]);
    }
}
