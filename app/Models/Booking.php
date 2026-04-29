<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Factories\HasFactory;

class Booking extends Model
{
    use HasFactory;

    public const STATUS_PENDING = 'pending';
    public const STATUS_CONFIRMED = 'confirmed';
    public const STATUS_CANCELLED = 'cancelled';

    protected $fillable = [
        'show_id',
        'user_id',
        'tickets_count',
        'qr_code',
        'is_checked_in',
        'checked_in_at',
        'payment_status',
        'status',
    ];

    protected function casts(): array
    {
        return [
            'is_checked_in' => 'boolean',
            'checked_in_at' => 'datetime',
        ];
    }

    public function show()
    {
        return $this->belongsTo(Show::class);
    }
    public function user()
    {
        return $this->belongsTo(User::class);
    }

    public function isPaymentSuccessful(): bool
    {
        return in_array($this->payment_status, ['success', 'paid'], true);
    }

    /** User may see QR / ticket file only after payment and confirmation. */
    public function exposesQrToUser(): bool
    {
        return $this->status === self::STATUS_CONFIRMED && $this->isPaymentSuccessful();
    }
}

