<?php

use App\Http\Controllers\BookingController;
use Illuminate\Support\Facades\Route;
use Inertia\Inertia;

Route::get('/', function () {
    return Inertia::render('welcome');
})->name('home');

Route::get('/booking', [BookingController::class, 'create'])->name('booking');

// Auth Routes
Route::middleware('guest')->group(function () {
    Route::get('register', [App\Http\Controllers\Auth\AuthController::class, 'createRegister'])->name('register');
    Route::post('register', [App\Http\Controllers\Auth\AuthController::class, 'storeRegister']);

    Route::get('login', [App\Http\Controllers\Auth\AuthController::class, 'create'])->name('login');
    Route::post('login', [App\Http\Controllers\Auth\AuthController::class, 'store']);

    Route::get('forgot-password', [App\Http\Controllers\Auth\PasswordResetController::class, 'create'])->name('password.request');
    Route::post('forgot-password', [App\Http\Controllers\Auth\PasswordResetController::class, 'store'])->name('password.email');

    Route::get('reset-password/{token}', [App\Http\Controllers\Auth\PasswordResetController::class, 'edit'])->name('password.reset');
    Route::post('reset-password', [App\Http\Controllers\Auth\PasswordResetController::class, 'update'])->name('password.store');
});

Route::middleware('auth')->group(function () {
    Route::get('verify-email', [App\Http\Controllers\Auth\EmailVerificationController::class, 'notice'])->name('verification.notice');

    Route::get('verify-email/{id}/{hash}', [App\Http\Controllers\Auth\EmailVerificationController::class, 'handler'])
        ->middleware(['signed', 'throttle:6,1'])
        ->name('verification.verify');

    Route::post('email/verification-notification', [App\Http\Controllers\Auth\EmailVerificationController::class, 'send'])
        ->middleware('throttle:6,1')
        ->name('verification.send');

    Route::post('booking', [BookingController::class, 'store'])->name('booking.store');
    Route::get('booking/success', [BookingController::class, 'success'])->name('booking.success');

    Route::post('logout', [App\Http\Controllers\Auth\AuthController::class, 'destroy'])->name('logout');

    Route::get('/dashboard', [BookingController::class, 'index'])->name('dashboard');
});
