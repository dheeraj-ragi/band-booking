<?php

namespace App\Http\Controllers;

use App\Http\Requests\Shows\StoreShowRequest;
use App\Http\Requests\Shows\UpdateShowRequest;
use App\Models\Show;
use App\Services\BookingService;
use App\Services\ShowService;
use App\Support\ApiResponse;

class ShowController extends Controller
{
    use ApiResponse;

    public function __construct(
        private readonly ShowService $showService,
        private readonly BookingService $bookingService
    ) {
    }

    public function index()
    {
        $shows = $this->showService->listPublicShows();

        return $this->successResponse('Shows fetched successfully.', $shows);
    }

    public function adminShows()
    {
        $shows = $this->showService->listAdminShows();

        return $this->successResponse('Admin shows fetched successfully.', $shows);
    }

    public function show(Show $show)
    {
        return $this->successResponse('Show fetched successfully.', $show);
    }

    public function store(StoreShowRequest $request)
    {
        $show = $this->showService->create($request->validated());

        return $this->successResponse('Show created successfully.', $show, 201);
    }

    public function update(UpdateShowRequest $request, Show $show)
    {
        $updated = $this->showService->update($show, $request->validated());

        return $this->successResponse('Show updated successfully.', $updated);
    }

    public function destroy(Show $show)
    {
        $this->showService->delete($show);

        return $this->successResponse('Show deleted successfully.');
    }

    public function analytics()
    {
        $analytics = $this->bookingService->analytics();

        return $this->successResponse('Analytics fetched successfully.', $analytics);
    }
}
