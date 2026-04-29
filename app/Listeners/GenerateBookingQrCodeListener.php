<?php

namespace App\Listeners;

use App\Events\PaymentCompleted;
use App\Jobs\GenerateBookingQrCode;

class GenerateBookingQrCodeListener
{
    public function handle(PaymentCompleted $event): void
    {
        GenerateBookingQrCode::dispatch($event->booking->id);
    }
}
