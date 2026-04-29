<?php

namespace Tests\Feature;

use App\Models\Booking;
use App\Models\Show;
use App\Models\User;
use Illuminate\Foundation\Testing\RefreshDatabase;
use Tests\TestCase;

class BookingFlowTest extends TestCase
{
    use RefreshDatabase;

    public function test_user_can_create_pending_booking(): void
    {
        $user = User::factory()->create();
        $show = Show::factory()->create([
            'max_seats' => 10,
            'booked_seats' => 0,
        ]);

        $response = $this->actingAs($user, 'sanctum')->postJson('/api/book', [
            'show_id' => $show->id,
            'tickets_count' => 2,
        ]);

        $response->assertCreated()
            ->assertJsonPath('success', true)
            ->assertJsonPath('data.status', 'pending')
            ->assertJsonPath('data.payment_status', 'pending');

        $this->assertDatabaseHas('bookings', [
            'show_id' => $show->id,
            'user_id' => $user->id,
            'tickets_count' => 2,
            'status' => 'pending',
            'payment_status' => 'pending',
        ]);
    }

    public function test_booking_fails_when_seats_are_unavailable(): void
    {
        $user = User::factory()->create();
        $show = Show::factory()->create([
            'max_seats' => 5,
            'booked_seats' => 5,
        ]);

        $response = $this->actingAs($user, 'sanctum')->postJson('/api/book', [
            'show_id' => $show->id,
            'tickets_count' => 1,
        ]);

        $response->assertStatus(422)->assertJsonPath('success', false);
    }

    public function test_check_in_blocks_duplicate_scan(): void
    {
        $user = User::factory()->create();
        $booking = Booking::factory()->create([
            'user_id' => $user->id,
            'status' => 'confirmed',
            'payment_status' => 'success',
            'is_checked_in' => true,
        ]);

        $response = $this->actingAs($user, 'sanctum')
            ->postJson('/api/check-in/' . $booking->id);

        $response->assertStatus(409)->assertJsonPath('success', false);
    }
}
