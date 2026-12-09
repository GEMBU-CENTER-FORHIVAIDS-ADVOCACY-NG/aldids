<?php

namespace App\Http\Controllers\Admin;

use App\Http\Controllers\Controller;
use App\Mail\AdminMessageSent;
use App\Models\Message;
use App\Models\MessageReply;
use Illuminate\Http\RedirectResponse;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Mail;

class MessageReplyController extends Controller
{
    public function compose(Request $request): RedirectResponse
    {
        $validated = $request->validate([
            'recipient_name' => 'nullable|string|max:255',
            'recipient_email' => 'required|email|max:255',
            'subject' => 'required|string|max:255',
            'body' => 'required|string|max:5000',
        ]);

        return $this->send($validated);
    }

    public function reply(Request $request, Message $message): RedirectResponse
    {
        $validated = $request->validate([
            'subject' => 'required|string|max:255',
            'body' => 'required|string|max:5000',
        ]);

        return $this->send([
            'recipient_name' => $message->name,
            'recipient_email' => $message->email,
            'subject' => $validated['subject'],
            'body' => $validated['body'],
        ], $message);
    }

    /**
     * @param  array{recipient_name?: string|null, recipient_email: string, subject: string, body: string}  $data
     */
    private function send(array $data, ?Message $message = null): RedirectResponse
    {
        $recipientName = $data['recipient_name'] ?? null;

        try {
            Mail::to($data['recipient_email'], $recipientName)
                ->send(new AdminMessageSent(
                    recipientName: $recipientName ?? '',
                    recipientEmail: $data['recipient_email'],
                    subjectLine: $data['subject'],
                    bodyText: $data['body'],
                ));
        } catch (\Throwable $e) {
            report($e);

            return back()
                ->with('error', 'The email could not be sent. Please check the mail settings and try again.')
                ->withInput();
        }

        MessageReply::create([
            'message_id' => $message?->id,
            'user_id' => auth()->id(),
            'recipient_name' => $recipientName,
            'recipient_email' => $data['recipient_email'],
            'subject' => $data['subject'],
            'body' => $data['body'],
        ]);

        return back()->with(
            'success',
            $message ? 'Reply sent successfully.' : 'Message sent successfully.',
        );
    }
}
