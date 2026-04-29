<?php

namespace App\Jobs;

use App\Models\Booking;
use Illuminate\Contracts\Queue\ShouldQueue;
use Illuminate\Foundation\Queue\Queueable;
use Illuminate\Support\Facades\Storage;
use Illuminate\Support\Str;
use SimpleSoftwareIO\QrCode\Facades\QrCode;

class GenerateBookingQrCode implements ShouldQueue
{
    use Queueable;

    public function __construct(private readonly int $bookingId)
    {
    }

    public function handle(): void
    {
        $booking = Booking::find($this->bookingId);

        if (! $booking || $booking->qr_code) {
            return;
        }

        $fileName = 'qrcodes/' . Str::uuid() . '.svg';
        Storage::disk('public')->makeDirectory('qrcodes');

        QrCode::format('svg')
            ->size(220)
            ->generate('BOOKING_ID:' . $booking->id, storage_path('app/public/' . $fileName));

        $booking->update([
            'qr_code' => $fileName,
        ]);
    }
}
