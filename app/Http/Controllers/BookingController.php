<?php

namespace App\Http\Controllers;

use App\Http\Requests\StoreBookingRequest;
use App\Models\Booking;
use App\Models\Extra;
use App\Models\ServiceType;
use App\Models\Topic;
use App\Services\BookingService;
use Illuminate\Http\Request;
use Inertia\Inertia;
use Inertia\Response;

class BookingController extends Controller
{
    public function __construct(protected BookingService $bookingService)
    {
    }

    /**
     * Display a listing of the resource.
     */
    public function index(): Response
    {
        $bookings = request()->user()->bookings()
            ->with(['serviceType', 'topic'])
            ->latest()
            ->get();

        return Inertia::render('dashboard/index', [
            'bookings' => $bookings
        ]);
    }

    /**
     * Show the form for creating a new resource.
     */
    public function create(): Response
    {
        return Inertia::render('booking', [
            'serviceTypes' => ServiceType::where('is_active', true)->get(),
            'topics' => Topic::where('is_active', true)->get(),
            'extras' => Extra::where('is_active', true)->get(),
        ]);
    }

    public function store(StoreBookingRequest $request)
    {
        $data = $request->validated();
        $data['user_id'] = $request->user()->id;

        $this->bookingService->createBooking($data);

        // Flash to session before redirecting
        session()->flash('booking_success', true);

        return to_route('booking.success');
    }

    public function success(): Response|\Illuminate\Http\RedirectResponse
    {
        if (!session('booking_success')) {
            return to_route('booking');
        }

        return Inertia::render('booking/success');
    }

    /**
     * Display the specified resource.
     */
    public function show(Booking $booking)
    {
        //
    }

    /**
     * Show the form for editing the specified resource.
     */
    public function edit(Booking $booking)
    {
        //
    }

    /**
     * Update the specified resource in storage.
     */
    public function update(Request $request, Booking $booking)
    {
        //
    }

    /**
     * Remove the specified resource from storage.
     */
    public function destroy(Booking $booking)
    {
        //
    }
}
