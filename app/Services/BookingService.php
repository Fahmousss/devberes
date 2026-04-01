<?php

namespace App\Services;

use App\Mail\BookingConfirmationMail;
use App\Models\Booking;
use Illuminate\Support\Facades\Mail;

class BookingService
{
    public function createBooking(array $data): Booking
    {
        $booking = Booking::create($data);

        // Send confirmation email
        // Mail::to($booking->email)->send(new BookingConfirmationMail($booking));

        return $booking;
    }
}
