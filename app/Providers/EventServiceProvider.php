<?php

namespace App\Providers;

use App\Events\BookingCreated;
use App\Listeners\LogBookingCreatedListener;
use App\Events\PaymentCompleted;
use App\Listeners\GenerateBookingQrCodeListener;
use App\Listeners\SendBookingEmailListener;
use Illuminate\Foundation\Support\Providers\EventServiceProvider as ServiceProvider;

class EventServiceProvider extends ServiceProvider
{
    protected $listen = [
        BookingCreated::class => [
            LogBookingCreatedListener::class,
        ],
        PaymentCompleted::class => [
            GenerateBookingQrCodeListener::class,
            SendBookingEmailListener::class,
        ],
    ];
}
