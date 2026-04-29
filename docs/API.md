# Band Booking API (v1)

All responses follow:

```json
{
  "success": true,
  "message": "string",
  "data": {}
}
```

## Auth

- `POST /api/register`
  - Body: `name`, `email`, `password`
- `POST /api/login`
  - Body: `email`, `password`
- `POST /api/logout` (auth required)

## Shows

- `GET /api/shows`
  - Public paginated shows list with availability and status.

### Admin Shows

- `GET /api/admin/shows` (admin)
- `POST /api/admin/shows` (admin)
  - Body: `title`, `venue`, `show_time`, `max_seats`
- `PUT /api/admin/shows/{show}` (admin)
- `DELETE /api/admin/shows/{show}` (admin)
- `GET /api/admin/analytics` (admin)
  - Returns `total_bookings`, `confirmed_bookings`, `revenue`, `sold_out_shows`

## Bookings

- `POST /api/book` (auth + rate limited)
  - Body: `show_id`, `tickets_count`
  - Creates booking in `pending` state.
- `POST /api/pay/{bookingId}` (auth)
  - Simulates payment (`success` or `failed`).
  - On success: booking becomes `confirmed`, QR generation and email are queued.
- `POST /api/check-in/{bookingId}` (auth)
- `POST /api/check-in/qr` (auth)
  - Body: `qr_code`
- `GET /api/my-bookings` (auth, paginated)

### Admin Bookings

- `GET /api/admin/bookings` (admin, paginated)

## Booking & Payment States

- Booking status: `pending`, `confirmed`, `cancelled`
- Payment status: `pending`, `success`, `failed`

## Notes

- Booking creation uses DB transaction and row locking (`lockForUpdate`) to prevent overbooking.
- Queue driver is configured for database by default.
- Public show list is cached and invalidated on show create/update/delete.
