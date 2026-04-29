<?php

namespace App\Jobs;

use App\Mail\BookingConfirmedMail;
use App\Models\Booking;
use Illuminate\Contracts\Queue\ShouldQueue;
use Illuminate\Foundation\Queue\Queueable;
use Illuminate\Support\Facades\Log;
use Illuminate\Support\Facades\Mail;

class SendBookingEmail implements ShouldQueue
{
    use Queueable;

    public function __construct(
        protected int $bookingId,
        protected string $userEmail
    ) {
    }

    public function handle(): void
    {
        $booking = Booking::with('show')->find($this->bookingId);

        if (! $booking) {
            return;
        }

        try {
            Mail::to($this->userEmail)->send(new BookingConfirmedMail($booking));

            Log::info('Booking confirmation email sent', [
                'booking_id' => $booking->id,
                'show_id' => $booking->show_id,
                'tickets' => $booking->tickets_count,
                'qr_code' => $booking->qr_code,
                'recipient' => $this->userEmail,
            ]);
        } catch (\Throwable $exception) {
            Log::error('Booking confirmation email failed', [
                'booking_id' => $booking->id,
                'recipient' => $this->userEmail,
                'error' => $exception->getMessage(),
            ]);

            throw $exception;
        }
    }
}
