<?php

namespace App\Http\Controllers\Portfolio;

use App\Http\Controllers\Controller;
use App\Mail\ContactAutoReply;
use App\Mail\NewContactMessage;
use App\Models\Message;
use App\Models\SiteSetting;
use App\Models\User;
use Illuminate\Http\RedirectResponse;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Mail;
use Illuminate\Support\Facades\RateLimiter;

class ContactController extends Controller
{
    public function store(Request $request): RedirectResponse
    {
        // Rate limiting: 5 submissions per hour per IP
        $key = 'contact.'.$request->ip();
        if (RateLimiter::tooManyAttempts($key, 5)) {
            $seconds = RateLimiter::availableIn($key);

            return back()
                ->withErrors(['message' => ['Please wait '.$seconds.' seconds before sending another message.']])
                ->withInput();
        }

        $validated = $request->validate([
            'name' => 'required|string|max:255',
            'email' => 'required|email|max:255',
            'subject' => 'required|string|max:255',
            'message' => 'required|string|max:2000',
            // Honeypot field - should be empty
            'website' => 'nullable|string',
        ]);

        // Check honeypot
        if (! empty($validated['website'])) {
            RateLimiter::hit($key, 3600);

            return redirect()->route('home');
        }

        $message = Message::create([
            'name' => $validated['name'],
            'email' => $validated['email'],
            'subject' => $validated['subject'],
            'message' => $validated['message'],
            'ip_address' => $request->ip(),
            'user_agent' => $request->userAgent(),
        ]);

        RateLimiter::hit($key, 3600);

        // Send email notifications synchronously so delivery does not
        // depend on a queue worker running on the server. The message is
        // delivered to the email configured in Site Settings, falling
        // back to admin users when none is set.
        $settings = SiteSetting::getInstance();
        $recipients = $settings->public_email
            ? [$settings->public_email]
            : User::where('is_admin', true)->pluck('email')->all();

        if ($recipients !== []) {
            try {
                Mail::to($recipients)->send(new NewContactMessage($message));
            } catch (\Throwable $e) {
                // Log email failure but don't fail the request; the
                // message is saved in the admin inbox either way.
                report($e);
            }
        }

        // Send auto-reply to sender
        try {
            Mail::to($validated['email'])->send(new ContactAutoReply($message));
        } catch (\Throwable $e) {
            report($e);
        }

        return back()->with('success', 'Message sent successfully! I\'ll get back to you soon.');
    }
}
