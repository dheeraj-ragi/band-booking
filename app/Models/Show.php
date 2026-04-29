<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Factories\HasFactory;

class Show extends Model
{
    use HasFactory;

    protected $fillable = [
        'title',
        'venue',
        'show_time',
        'max_seats',
        'booked_seats',
    ];

    protected function casts(): array
    {
        return [
            'show_time' => 'datetime',
        ];
    }

    public function bookings()
    {
        return $this->hasMany(Booking::class);
    }

    public function getAvailableSeatsAttribute(): int
    {
        return max($this->max_seats - $this->booked_seats, 0);
    }
}
