<?php

namespace App\Services;

use App\Models\Booking;
use Illuminate\Support\Facades\Log;

class PaymentService
{
    public function process(Booking $booking): array
    {
        Log::info('Processing payment simulation', [
            'booking_id' => $booking->id,
            'user_id' => $booking->user_id,
            'tickets_count' => $booking->tickets_count,
        ]);

        $status = random_int(1, 100) <= 85 ? 'success' : 'failed';

        $booking->update([
            'payment_status' => $status,
        ]);

        if ($status === 'success') {
            Log::info('Payment simulation succeeded', ['booking_id' => $booking->id]);
            return ['status' => 'success', 'message' => 'Payment completed successfully.'];
        }

        Log::warning('Payment simulation failed', ['booking_id' => $booking->id]);

        return ['status' => 'failed', 'message' => 'Payment failed. Please retry.'];
    }
}
