<?php

namespace App\Http\Controllers\Admin;

use App\Http\Controllers\Controller;
use App\Models\Message;
use App\Models\MessageReply;
use Illuminate\Http\RedirectResponse;
use Illuminate\Http\Request;
use Inertia\Inertia;
use Inertia\Response;
use Symfony\Component\HttpFoundation\StreamedResponse;

class MessageController extends Controller
{
    public function index(Request $request): Response
    {
        $query = Message::ordered();

        if ($request->filled('filter')) {
            match ($request->filter) {
                'unread' => $query->unread(),
                'starred' => $query->starred(),
                'spam' => $query->spam(),
                default => null
            };
        }

        if ($request->filled('search')) {
            $search = $request->search;
            $query->where(function ($q) use ($search) {
                $q->where('name', 'like', "%{$search}%")
                    ->orWhere('email', 'like', "%{$search}%")
                    ->orWhere('subject', 'like', "%{$search}%");
            });
        }

        $messages = $query->paginate(20)->through(fn ($message) => [
            'id' => $message->id,
            'name' => $message->name,
            'email' => $message->email,
            'subject' => $message->subject,
            'created_at' => $message->created_at->toISOString(),
            'is_read' => ! is_null($message->read_at),
            'is_starred' => $message->is_starred,
            'is_spam' => $message->is_spam,
        ]);

        return Inertia::render('admin/messages/index', [
            'messages' => $messages,
            'sentMessages' => MessageReply::with('sender:id,name')
                ->latest()
                ->limit(10)
                ->get()
                ->map(fn (MessageReply $reply) => [
                    'id' => $reply->id,
                    'message_id' => $reply->message_id,
                    'recipient_name' => $reply->recipient_name,
                    'recipient_email' => $reply->recipient_email,
                    'subject' => $reply->subject,
                    'created_at' => $reply->created_at->toISOString(),
                    'sender_name' => optional($reply->sender)->name ?? 'Admin',
                ]),
            'filters' => [
                'current' => $request->filter,
                'search' => $request->search,
            ],
        ]);
    }

    public function show(Message $message): Response
    {
        $message->markAsRead();

        return Inertia::render('admin/messages/show', [
            'message' => [
                'id' => $message->id,
                'name' => $message->name,
                'email' => $message->email,
                'subject' => $message->subject,
                'message' => $message->message,
                'ip_address' => $message->ip_address,
                'user_agent' => $message->user_agent,
                'is_starred' => $message->is_starred,
                'is_spam' => $message->is_spam,
                'created_at' => $message->created_at->toISOString(),
                'read_at' => $message->read_at?->toISOString(),
            ],
            'replies' => $message->replies()
                ->with('sender:id,name')
                ->get()
                ->map(fn (MessageReply $reply) => [
                    'id' => $reply->id,
                    'recipient_name' => $reply->recipient_name,
                    'recipient_email' => $reply->recipient_email,
                    'subject' => $reply->subject,
                    'body' => $reply->body,
                    'created_at' => $reply->created_at->toISOString(),
                    'sender_name' => optional($reply->sender)->name ?? 'Admin',
                ]),
        ]);
    }

    public function update(Request $request, Message $message): RedirectResponse
    {
        $validated = $request->validate([
            'read_at' => 'nullable|boolean',
            'is_starred' => 'boolean',
            'is_spam' => 'boolean',
        ]);

        if (array_key_exists('read_at', $validated)) {
            $validated['read_at'] = $validated['read_at'] ? now() : null;
        }

        $message->update($validated);

        return back()->with('success', 'Message updated successfully.');
    }

    public function destroy(Message $message): RedirectResponse
    {
        $message->delete();

        return redirect()->route('admin.messages.index')
            ->with('success', 'Message deleted successfully.');
    }

    public function bulkAction(Request $request): RedirectResponse
    {
        $validated = $request->validate([
            'message_ids' => 'required|array',
            'message_ids.*' => 'exists:messages,id',
            'action' => 'required|in:mark_read,mark_unread,star,unstar,mark_spam,delete',
        ]);

        $messages = Message::whereIn('id', $validated['message_ids'])->get();

        match ($validated['action']) {
            'mark_read' => $messages->each->markAsRead(),
            'mark_unread' => $messages->each(function ($m) {
                $m->update(['read_at' => null]);
            }),
            'star' => $messages->each(function ($m) {
                $m->update(['is_starred' => true]);
            }),
            'unstar' => $messages->each(function ($m) {
                $m->update(['is_starred' => false]);
            }),
            'mark_spam' => $messages->each(function ($m) {
                $m->update(['is_spam' => true]);
            }),
            'delete' => $messages->each->delete(),
            default => null
        };

        return back()->with('success', 'Action completed successfully.');
    }

    public function export(Request $request): StreamedResponse
    {
        $query = Message::ordered();

        if ($request->filled('filter')) {
            match ($request->filter) {
                'unread' => $query->unread(),
                'starred' => $query->starred(),
                'spam' => $query->spam(),
                default => null
            };
        }

        if ($request->filled('search')) {
            $search = $request->search;
            $query->where(function ($q) use ($search) {
                $q->where('name', 'like', "%{$search}%")
                    ->orWhere('email', 'like', "%{$search}%")
                    ->orWhere('subject', 'like', "%{$search}%");
            });
        }

        $messages = $query->get();

        return response()->streamDownload(function () use ($messages): void {
            $handle = fopen('php://output', 'w');

            if ($handle === false) {
                return;
            }

            fputcsv($handle, ['ID', 'Name', 'Email', 'Subject', 'Message', 'IP Address', 'Created At', 'Status', 'Starred', 'Spam']);

            foreach ($messages as $message) {
                fputcsv($handle, [
                    $message->id,
                    $message->name,
                    $message->email,
                    $message->subject,
                    $message->message,
                    $message->ip_address ?? '',
                    $message->created_at?->format('Y-m-d H:i:s') ?? '',
                    $message->read_at ? 'Read' : 'Unread',
                    $message->is_starred ? 'Yes' : 'No',
                    $message->is_spam ? 'Yes' : 'No',
                ]);
            }

            fclose($handle);
        }, 'messages-'.now()->format('Y-m-d').'.csv', [
            'Content-Type' => 'text/csv',
            'Cache-Control' => 'no-cache, must-revalidate',
        ]);
    }
}
