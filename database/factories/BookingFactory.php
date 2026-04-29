<?php

namespace Database\Factories;

use App\Models\Booking;
use App\Models\Show;
use App\Models\User;
use Illuminate\Database\Eloquent\Factories\Factory;

class BookingFactory extends Factory
{
    protected $model = Booking::class;

    public function definition(): array
    {
        return [
            'show_id' => Show::factory(),
            'user_id' => User::factory(),
            'tickets_count' => 1,
            'qr_code' => null,
            'is_checked_in' => false,
            'checked_in_at' => null,
            'payment_status' => 'pending',
            'status' => 'pending',
        ];
    }
}
