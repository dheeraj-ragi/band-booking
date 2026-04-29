<?php

namespace App\Services;

use App\Events\BookingCreated;
use App\Events\PaymentCompleted;
use App\Models\Booking;
use App\Models\Show;
use App\Models\User;
use Illuminate\Contracts\Pagination\LengthAwarePaginator;
use Illuminate\Support\Facades\DB;
use Illuminate\Support\Facades\Log;
use Throwable;
use Symfony\Component\HttpKernel\Exception\HttpException;

class BookingService
{
    public function createPendingBooking(User $user, int $showId, int $ticketsCount): Booking
    {
        Log::info('Booking attempt started', [
            'user_id' => $user->id,
            'show_id' => $showId,
            'tickets_count' => $ticketsCount,
        ]);

        try {
            $booking = DB::transaction(function () use ($user, $showId, $ticketsCount) {
                $show = Show::query()->lockForUpdate()->find($showId);

                if (! $show) {
                    throw new HttpException(404, 'Show not found.');
                }

                $availableSeats = $show->max_seats - $show->booked_seats;
                if ($availableSeats < $ticketsCount) {
                    throw new HttpException(422, 'Not enough seats available.');
                }

                $booking = Booking::create([
                    'show_id' => $show->id,
                    'user_id' => $user->id,
                    'tickets_count' => $ticketsCount,
                    'payment_status' => 'pending',
                    'status' => 'pending',
                ]);

                $show->increment('booked_seats', $ticketsCount);

                return $booking;
            });
        } catch (Throwable $exception) {
            Log::warning('Booking attempt failed', [
                'user_id' => $user->id,
                'show_id' => $showId,
                'reason' => $exception->getMessage(),
            ]);
            throw $exception;
        }

        event(new BookingCreated($booking));

        return $booking;
    }

    public function processPayment(Booking $booking, PaymentService $paymentService): Booking
    {
        if ($booking->status === 'cancelled') {
            throw new HttpException(422, 'Cancelled booking cannot be paid.');
        }

        if ($booking->status === 'confirmed' && $booking->payment_status === 'success') {
            throw new HttpException(422, 'Booking payment already completed.');
        }

        $result = $paymentService->process($booking);
        $booking->refresh();

        if ($result['status'] === 'success') {
            $booking->update(['status' => 'confirmed']);
            $booking->refresh();
            event(new PaymentCompleted($booking));
        } else {
            Log::warning('Cancelling pending booking after payment failure', [
                'booking_id' => $booking->id,
            ]);
            DB::transaction(function () use ($booking) {
                $booking = Booking::query()->lockForUpdate()->find($booking->id);
                if (! $booking) {
                    return;
                }

                $show = Show::query()->lockForUpdate()->find($booking->show_id);

                if ($show && $booking && $booking->status === 'pending') {
                    $show->decrement('booked_seats', $booking->tickets_count);
                    $booking->update(['status' => 'cancelled']);
                }
            });
            $booking->refresh();
        }

        return $booking;
    }

    public function checkInByQr(string $qrCode): Booking
    {
        $booking = Booking::query()->where('qr_code', $qrCode)->first();

        if (! $booking) {
            throw new HttpException(404, 'Booking not found for this QR code.');
        }

        return $this->checkInBooking($booking);
    }

    public function checkInBooking(Booking $booking): Booking
    {
        if ($booking->status !== 'confirmed' || $booking->payment_status !== 'success') {
            throw new HttpException(422, 'Only confirmed paid bookings can be checked in.');
        }

        if ($booking->is_checked_in) {
            throw new HttpException(409, 'Booking already checked in.');
        }

        $booking->update([
            'is_checked_in' => true,
            'checked_in_at' => now(),
        ]);

        return $booking;
    }

    public function listAdminBookings(int $perPage = 15): LengthAwarePaginator
    {
        return Booking::query()
            ->with(['show', 'user'])
            ->latest()
            ->paginate($perPage);
    }

    public function listUserBookings(User $user, int $perPage = 10): LengthAwarePaginator
    {
        $paginator = Booking::query()
            ->where('user_id', $user->id)
            ->where('status', '!=', Booking::STATUS_CANCELLED)
            ->where('payment_status', '!=', 'failed')
            ->with('show')
            ->latest()
            ->paginate($perPage);

        $paginator->setCollection(
            $paginator->getCollection()->map(function (Booking $booking) {
                if (! $booking->exposesQrToUser()) {
                    $booking->makeHidden(['qr_code']);
                }

                return $booking;
            })
        );

        return $paginator;
    }

    public function analytics(): array
    {
        $totalBookings = Booking::count();
        $confirmed = Booking::query()->where('status', 'confirmed')->count();
        $revenue = Booking::query()
            ->where('status', 'confirmed')
            ->sum(DB::raw('tickets_count * 500'));
        $soldOutShows = Show::query()
            ->whereColumn('booked_seats', '>=', 'max_seats')
            ->count();

        return [
            'total_shows' => Show::count(),
            'total_bookings' => $totalBookings,
            'confirmed_bookings' => $confirmed,
            'revenue' => $revenue,
            'sold_out_shows' => $soldOutShows,
        ];
    }
}
