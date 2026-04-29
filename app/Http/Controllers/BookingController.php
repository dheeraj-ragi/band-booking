<?php

namespace App\Http\Controllers;

use App\Http\Requests\Bookings\StoreBookingRequest;
use App\Models\Booking;
use App\Services\BookingService;
use App\Services\PaymentService;
use Illuminate\Http\Request;
use App\Support\ApiResponse;

class BookingController extends Controller
{
    use ApiResponse;

    public function __construct(
        private readonly BookingService $bookingService,
        private readonly PaymentService $paymentService
    ) {
    }

    public function store(StoreBookingRequest $request)
    {
        $booking = $this->bookingService->createPendingBooking(
            $request->user(),
            (int) $request->show_id,
            (int) $request->tickets_count
        );

        return $this->successResponse('Booking created. Awaiting payment.', $booking, 201);
    }

    public function checkIn($bookingId)
    {
        $booking = Booking::query()->findOrFail($bookingId);
        $checkedIn = $this->bookingService->checkInBooking($booking);

        return $this->successResponse('Check-in successful.', $checkedIn);
    }

    public function checkInByQr(Request $request)
    {
        $request->validate([
            'qr_code' => ['required', 'string'],
        ]);

        $checkedIn = $this->bookingService->checkInByQr($request->string('qr_code')->toString());

        return $this->successResponse('Check-in successful.', $checkedIn);
    }

    public function pay($bookingId)
    {
        $booking = Booking::query()->findOrFail($bookingId);
        $booking = $this->bookingService->processPayment($booking, $this->paymentService);

        return $this->successResponse('Payment processing finished.', $booking);
    }

    public function allBookings()
    {
        $bookings = $this->bookingService->listAdminBookings();

        return $this->successResponse('All bookings fetched successfully.', $bookings);
    }

    public function myBookings(Request $request)
    {
        $bookings = $this->bookingService->listUserBookings($request->user());

        return $this->successResponse('My bookings fetched successfully.', $bookings);
    }
}
