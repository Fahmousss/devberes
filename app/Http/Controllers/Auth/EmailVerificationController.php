<?php

namespace App\Http\Controllers\Auth;

use App\Http\Controllers\Controller;
use Illuminate\Foundation\Auth\EmailVerificationRequest;
use Illuminate\Http\Request;
use Inertia\Inertia;
use Inertia\Response;

class EmailVerificationController extends Controller
{
    /**
     * Display the email verification prompt.
     */
    public function notice(Request $request): Response
    {
        return $request->user()->hasVerifiedEmail()
            ? redirect()->intended(route('home'))
            : Inertia::render('auth/verify-email', [
                'status' => session('status'),
            ]);
    }

    /**
     * Handle an email verification request.
     */
    public function handler(EmailVerificationRequest $request)
    {
        $request->fulfill();

        return redirect()->intended(route('home'));
    }

    /**
     * Send a new email verification notification.
     */
    public function send(Request $request)
    {
        if ($request->user()->hasVerifiedEmail()) {
            return redirect()->intended(route('home'));
        }

        $request->user()->sendEmailVerificationNotification();

        return back()->with('status', 'verification-link-sent');
    }
}
