<?php

namespace App\Http\Controllers\Admin;

use App\Http\Controllers\Controller;
use App\Models\Message;
use App\Models\Project;
use App\Models\Skill;
use Inertia\Inertia;
use Inertia\Response;

class DashboardController extends Controller
{
    public function index(): Response
    {
        return Inertia::render('admin/dashboard', [
            'stats' => [
                'totalProjects' => Project::count(),
                'publishedProjects' => Project::published()->count(),
                'draftProjects' => Project::where('status', 'draft')->count(),
                'skillsCount' => Skill::count(),
                'unreadMessages' => Message::unread()->count(),
                'totalMessages' => Message::count(),
            ],
            'recentMessages' => Message::ordered()
                ->take(5)
                ->get()
                ->map(fn ($message) => [
                    'id' => $message->id,
                    'name' => $message->name,
                    'email' => $message->email,
                    'subject' => $message->subject,
                    'created_at' => $message->created_at->toISOString(),
                    'is_read' => ! is_null($message->read_at),
                ]),
        ]);
    }
}
