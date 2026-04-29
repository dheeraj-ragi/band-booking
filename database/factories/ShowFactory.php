<?php

namespace Database\Factories;

use App\Models\Show;
use Illuminate\Database\Eloquent\Factories\Factory;

class ShowFactory extends Factory
{
    protected $model = Show::class;

    public function definition(): array
    {
        return [
            'title' => $this->faker->sentence(3),
            'venue' => $this->faker->city(),
            'show_time' => now()->addDays(3),
            'max_seats' => 100,
            'booked_seats' => 0,
        ];
    }
}
