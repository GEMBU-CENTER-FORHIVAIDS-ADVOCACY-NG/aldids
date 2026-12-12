<?php

use App\Mail\ContactAutoReply;
use App\Mail\NewContactMessage;
use App\Models\Message;
use App\Models\SiteSetting;
use App\Models\User;
use Illuminate\Support\Facades\Mail;
use Illuminate\Support\Facades\RateLimiter;

test('contact form validates required fields', function () {
    $response = $this->post(route('contact.store'), []);

    $response->assertSessionHasErrors(['name', 'email', 'subject', 'message']);
});

test('contact form validates email format', function () {
    $response = $this->post(route('contact.store'), [
        'name' => 'John Doe',
        'email' => 'invalid-email',
        'subject' => 'Test Subject',
        'message' => 'Test message content.',
    ]);

    $response->assertSessionHasErrors(['email']);
});

test('contact form saves valid message', function () {
    $data = [
        'name' => 'John Doe',
        'email' => 'john@example.com',
        'subject' => 'Test Subject',
        'message' => 'This is a test message.',
    ];

    $response = $this->post(route('contact.store'), $data);

    $response->assertRedirect();
    $response->assertSessionHas('success');

    expect(Message::latest()->first())->toMatchArray([
        'name' => 'John Doe',
        'email' => 'john@example.com',
        'subject' => 'Test Subject',
        'message' => 'This is a test message.',
    ]);
});

test('contact form stores ip address and user agent', function () {
    $data = [
        'name' => 'John Doe',
        'email' => 'john@example.com',
        'subject' => 'Test Subject',
        'message' => 'This is a test message.',
    ];

    $this->withHeader('User-Agent', 'TestBrowser/1.0')
        ->post(route('contact.store'), $data);

    $message = Message::latest()->first();
    expect($message->ip_address)->not->toBeNull();
    expect($message->user_agent)->toBe('TestBrowser/1.0');
});

test('honeypot field prevents spam submission', function () {
    $data = [
        'name' => 'Spam Bot',
        'email' => 'spam@example.com',
        'subject' => 'Spam',
        'message' => 'Spam content.',
        'website' => 'filled', // Honeypot should be empty
    ];

    $response = $this->post(route('contact.store'), $data);

    $response->assertRedirect(route('home'));
    expect(Message::where('name', 'Spam Bot'))->doesntExist();
});

test('contact form rate limiting prevents too many submissions', function () {
    // Exhaust the 5-submission limit for this IP
    for ($i = 0; $i < 5; $i++) {
        RateLimiter::hit('contact.127.0.0.1', 3600);
    }

    $data = [
        'name' => 'John Doe',
        'email' => 'john@example.com',
        'subject' => 'Test Subject',
        'message' => 'This is a test message.',
    ];

    $response = $this->post(route('contact.store'), $data);

    $response->assertSessionHasErrors();
});

test('contact form emails the site settings email address', function () {
    Mail::fake();

    SiteSetting::getInstance()->update(['public_email' => 'owner@settings.test']);
    User::factory()->admin()->create(['email' => 'admin@example.com']);

    $response = $this->post(route('contact.store'), [
        'name' => 'Jane Visitor',
        'email' => 'jane@example.com',
        'subject' => 'Hello',
        'message' => 'Please deliver to my inbox.',
    ]);

    $response->assertRedirect();
    $response->assertSessionHas('success');

    Mail::assertSent(NewContactMessage::class, function ($mail) {
        return $mail->hasTo('owner@settings.test')
            && ! $mail->hasTo('admin@example.com')
            && $mail->hasReplyTo('jane@example.com');
    });
});

test('contact form falls back to admin emails when no settings email is set', function () {
    Mail::fake();

    SiteSetting::getInstance()->update(['public_email' => null]);
    User::factory()->admin()->create(['email' => 'admin@example.com']);

    $this->post(route('contact.store'), [
        'name' => 'Jane Visitor',
        'email' => 'jane@example.com',
        'subject' => 'Hello',
        'message' => 'Fallback delivery please.',
    ]);

    Mail::assertSent(NewContactMessage::class, fn ($mail) => $mail->hasTo('admin@example.com'));
});

test('contact form sends an auto reply to the sender', function () {
    Mail::fake();

    SiteSetting::getInstance()->update(['public_email' => 'owner@settings.test']);

    $this->post(route('contact.store'), [
        'name' => 'Jane Visitor',
        'email' => 'jane@example.com',
        'subject' => 'Hello',
        'message' => 'Auto reply please.',
    ]);

    Mail::assertSent(ContactAutoReply::class, fn ($mail) => $mail->hasTo('jane@example.com'));
});

test('new contact message email renders with visitor details', function () {
    // Regression: the mailable property must not be named $message,
    // which Laravel reserves in mail views — rendering would throw.
    $message = Message::factory()->create([
        'name' => 'Jane Visitor',
        'email' => 'jane@example.com',
        'subject' => 'Let us build something',
        'message' => 'I would like to discuss a project.',
    ]);

    $html = (new NewContactMessage($message))->render();

    expect($html)->toContain('Jane Visitor')
        ->and($html)->toContain('jane@example.com')
        ->and($html)->toContain('Let us build something')
        ->and($html)->toContain('I would like to discuss a project.');
});

test('contact form validates message max length', function () {
    $response = $this->post(route('contact.store'), [
        'name' => 'John Doe',
        'email' => 'john@example.com',
        'subject' => 'Test Subject',
        'message' => str_repeat('a', 2001), // Exceeds max 2000
    ]);

    $response->assertSessionHasErrors(['message']);
});
