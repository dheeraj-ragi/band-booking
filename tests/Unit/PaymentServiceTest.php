<?php

namespace Tests\Unit;

use App\Models\Booking;
use App\Services\PaymentService;
use Illuminate\Foundation\Testing\RefreshDatabase;
use Tests\TestCase;

class PaymentServiceTest extends TestCase
{
    use RefreshDatabase;

    public function test_payment_service_returns_expected_status_values(): void
    {
        $booking = Booking::factory()->create([
            'payment_status' => 'pending',
            'status' => 'pending',
        ]);

        $service = app(PaymentService::class);
        $result = $service->process($booking);

        $this->assertContains($result['status'], ['success', 'failed']);

        $booking->refresh();
        $this->assertContains($booking->payment_status, ['success', 'failed']);
    }
}
