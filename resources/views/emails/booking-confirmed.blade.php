<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Booking Confirmed</title>
</head>
<body style="font-family: Arial, sans-serif; background: #0b0b0f; color: #f8fafc; margin: 0; padding: 24px;">
    <table role="presentation" width="100%" cellspacing="0" cellpadding="0" style="max-width: 640px; margin: 0 auto; background: #161625; border: 1px solid #2b2b43; border-radius: 12px;">
        <tr>
            <td style="padding: 24px;">
                <h1 style="margin: 0 0 12px; font-size: 24px; color: #ffffff;">Your ticket is confirmed</h1>
                <p style="margin: 0 0 18px; color: #cbd5e1;">
                    Thanks for booking with Jammers. Your payment was successful.
                </p>

                <div style="background: #0f0f1a; border: 1px dashed #6d28d9; border-radius: 10px; padding: 16px; margin-bottom: 18px;">
                    <p style="margin: 0 0 8px; color: #e2e8f0;"><strong>Booking #{{ $booking->id }}</strong></p>
                    <p style="margin: 0 0 6px; color: #cbd5e1;">Show: {{ $booking->show?->title ?? 'N/A' }}</p>
                    <p style="margin: 0 0 6px; color: #cbd5e1;">Venue: {{ $booking->show?->venue ?? 'N/A' }}</p>
                    @if($booking->show?->show_time)
                        @php
                            $st = $booking->show->show_time;
                            $whenLine = $st->minute === 0 ? $st->format('l, g a') : $st->format('l, g:i a');
                        @endphp
                        <p style="margin: 0 0 4px; color: #cbd5e1;">When: {{ $whenLine }}</p>
                        <p style="margin: 0 0 6px; color: #94a3b8; font-size: 13px;">{{ $st->format('M j, Y') }}</p>
                    @else
                        <p style="margin: 0 0 6px; color: #cbd5e1;">Show time: N/A</p>
                    @endif
                    <p style="margin: 0; color: #cbd5e1;">Tickets: {{ $booking->tickets_count }}</p>
                </div>

                @if($booking->qr_code)
                    <p style="margin: 0 0 10px; color: #cbd5e1;">Your QR ticket:</p>
                    <p style="margin: 0 0 14px;">
                        <a href="{{ \Illuminate\Support\Facades\Storage::disk('public')->url($booking->qr_code) }}" style="color: #a78bfa;">
                            View / Download QR Code
                        </a>
                    </p>
                @endif

                <p style="margin: 0; color: #94a3b8; font-size: 12px;">
                    Please show this QR code at the venue check-in gate.
                </p>
            </td>
        </tr>
    </table>
</body>
</html>
