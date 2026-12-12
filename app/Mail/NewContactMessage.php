<?php

namespace App\Mail;

use App\Models\Message;
use Illuminate\Bus\Queueable;
use Illuminate\Mail\Mailable;
use Illuminate\Mail\Mailables\Content;
use Illuminate\Mail\Mailables\Envelope;
use Illuminate\Queue\SerializesModels;

class NewContactMessage extends Mailable
{
    use Queueable, SerializesModels;

    // NB: not named $message — Laravel injects its own $message
    // (Illuminate\Mail\Message) into every mail view, which would
    // shadow this property and break rendering.
    public function __construct(
        public Message $contactMessage
    ) {}

    public function envelope(): Envelope
    {
        return new Envelope(
            // Replies from the inbox go straight to the visitor.
            replyTo: [$this->contactMessage->email],
            subject: "New Contact Message: {$this->contactMessage->subject}",
        );
    }

    public function content(): Content
    {
        return new Content(
            view: 'mail.contact-new',
        );
    }
}
