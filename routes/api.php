<?php

use App\Http\Controllers\ShowController;
use App\Http\Controllers\BookingController;
use Illuminate\Support\Facades\Route;
use App\Http\Controllers\AuthController;

Route::get('/shows', [ShowController::class, 'index']);
Route::get('/book', function () {
    return response()->json([
        'success' => false,
        'message' => 'Use POST /api/book to create a booking.',
        'data' => null,
    ], 405);
});

Route::middleware(['auth:sanctum', 'admin'])->group(function () {
    Route::get('/admin/bookings', [BookingController::class, 'allBookings']);
    Route::get('/admin/shows', [ShowController::class, 'adminShows']);
    Route::get('/admin/shows/{show}', [ShowController::class, 'show']);
    Route::post('/admin/shows', [ShowController::class, 'store']);
    Route::put('/admin/shows/{show}', [ShowController::class, 'update']);
    Route::delete('/admin/shows/{show}', [ShowController::class, 'destroy']);
    Route::get('/admin/analytics', [ShowController::class, 'analytics']);
});

Route::middleware('auth:sanctum')->group(function () {
    Route::get('/me', [AuthController::class, 'me']);
    Route::post('/book', [BookingController::class, 'store'])->middleware('throttle:booking');
    Route::post('/check-in/qr', [BookingController::class, 'checkInByQr']);
    Route::post('/check-in/{bookingId}', [BookingController::class, 'checkIn']);
    Route::post('/pay/{bookingId}', [BookingController::class, 'pay']);
    Route::get('/my-bookings', [BookingController::class, 'myBookings']);
});

Route::post('/register', [AuthController::class, 'register']);
Route::post('/login', [AuthController::class, 'login']);

Route::middleware('auth:sanctum')->group(function () {
    Route::post('/logout', [AuthController::class, 'logout']);
});