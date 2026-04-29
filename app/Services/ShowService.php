<?php

namespace App\Services;

use App\Models\Show;
use Illuminate\Contracts\Pagination\LengthAwarePaginator;
use Illuminate\Support\Facades\Cache;

class ShowService
{
    public const CACHE_KEY = 'shows:list:page:';
    public const CACHE_TTL_SECONDS = 120;

    public function listPublicShows(int $perPage = 9): LengthAwarePaginator
    {
        $page = request()->integer('page', 1);
        $cacheKey = self::CACHE_KEY . $page . ':per:' . $perPage;

        return Cache::remember($cacheKey, self::CACHE_TTL_SECONDS, function () use ($perPage) {
            return Show::query()
                ->orderBy('show_time')
                ->paginate($perPage)
                ->through(function (Show $show) {
                    $availableSeats = max($show->max_seats - $show->booked_seats, 0);

                    return [
                        'id' => $show->id,
                        'title' => $show->title,
                        'venue' => $show->venue,
                        'show_time' => $show->show_time,
                        'max_seats' => $show->max_seats,
                        'booked_seats' => $show->booked_seats,
                        'available_seats' => $availableSeats,
                        'status' => $availableSeats === 0 ? 'sold_out' : 'available',
                    ];
                });
        });
    }

    public function listAdminShows(int $perPage = 15): LengthAwarePaginator
    {
        return Show::query()
            ->withCount('bookings')
            ->latest()
            ->paginate($perPage);
    }

    public function create(array $payload): Show
    {
        $show = Show::create($payload);
        $this->invalidateShowsCache();

        return $show;
    }

    public function update(Show $show, array $payload): Show
    {
        $show->update($payload);
        $show->refresh();
        $this->invalidateShowsCache();

        return $show;
    }

    public function delete(Show $show): void
    {
        $show->delete();
        $this->invalidateShowsCache();
    }

    public function invalidateShowsCache(): void
    {
        for ($i = 1; $i <= 30; $i++) {
            Cache::forget(self::CACHE_KEY . $i . ':per:9');
            Cache::forget(self::CACHE_KEY . $i . ':per:15');
        }
    }
}
