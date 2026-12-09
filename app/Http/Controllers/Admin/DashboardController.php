<?php

namespace App\Http\Controllers\Admin;

use App\Http\Controllers\Controller;
use App\Models\Certification;
use App\Models\Education;
use App\Models\Experience;
use App\Models\Message;
use App\Models\Project;
use App\Models\ProjectImage;
use App\Models\Service;
use App\Models\Skill;
use App\Models\SocialLink;
use App\Models\Testimonial;
use Carbon\CarbonInterface;
use Inertia\Inertia;
use Inertia\Response;

class DashboardController extends Controller
{
    public function index(): Response
    {
        $now = now();
        $weekStart = $now->copy()->startOfWeek();
        $lastWeekStart = $weekStart->copy()->subWeek();

        $totalMessages = Message::count();
        $unreadMessages = Message::unread()->count();
        $experiences = Experience::count();
        $educations = Education::count();
        $certifications = Certification::count();
        $testimonials = Testimonial::count();
        $services = Service::count();

        $contentBlocks = $experiences + $educations + $certifications + $testimonials + $services;

        $stats = [
            'totalProjects' => Project::count(),
            'publishedProjects' => Project::published()->count(),
            'draftProjects' => Project::where('status', 'draft')->count(),
            'featuredProjects' => Project::featured()->count(),
            'totalSkills' => Skill::count(),
            'visibleSkills' => Skill::visible()->count(),
            'skillCategories' => Skill::query()
                ->whereNotNull('category')
                ->distinct()
                ->count('category'),
            'totalMessages' => $totalMessages,
            'unreadMessages' => $unreadMessages,
            'readMessages' => $totalMessages - $unreadMessages,
            'messagesToday' => Message::where('created_at', '>=', $now->copy()->startOfDay())->count(),
            'messagesThisWeek' => Message::where('created_at', '>=', $weekStart)->count(),
            'messagesLastWeek' => Message::whereBetween('created_at', [$lastWeekStart, $weekStart])->count(),
            'totalImages' => ProjectImage::count(),
            'experiencesCount' => $experiences,
            'educationsCount' => $educations,
            'certificationsCount' => $certifications,
            'testimonialsCount' => $testimonials,
            'servicesCount' => $services,
            'socialLinksCount' => SocialLink::count(),
            'visibleServices' => Service::visible()->count(),
            'visibleTestimonials' => Testimonial::visible()->count(),
            'contentBlocks' => $contentBlocks,
        ];

        $messageTrend = $this->messageTrend($now);
        $monthlyMessages = $this->monthlyMessages($now);

        $projectStatusCounts = Project::query()
            ->selectRaw('status, count(*) as aggregate')
            ->groupBy('status')
            ->pluck('aggregate', 'status');

        $projectsByStatus = collect(['published', 'draft'])
            ->map(fn (string $status): array => [
                'status' => ucfirst($status),
                'count' => (int) ($projectStatusCounts[$status] ?? 0),
            ])
            ->all();

        return Inertia::render('admin/dashboard', [
            'today' => $now->isoFormat('ddd, D MMM YYYY'),
            'stats' => $stats,
            'messageTrend' => $messageTrend,
            'monthlyMessages' => $monthlyMessages,
            'projectsByStatus' => $projectsByStatus,
            'recentMessages' => Message::ordered()
                ->take(5)
                ->get()
                ->map(fn (Message $message): array => [
                    'id' => $message->id,
                    'name' => $message->name,
                    'email' => $message->email,
                    'subject' => $message->subject,
                    'created_at' => $message->created_at->toISOString(),
                    'is_read' => ! is_null($message->read_at),
                ]),
            'recentProjects' => Project::query()
                ->orderByDesc('updated_at')
                ->take(4)
                ->get()
                ->map(fn (Project $project): array => [
                    'id' => $project->id,
                    'title' => $project->title,
                    'slug' => $project->slug,
                    'status' => $project->status,
                    'is_featured' => $project->is_featured,
                    'thumbnail_url' => $project->thumbnail_url,
                    'updated_at' => $project->updated_at?->toISOString(),
                ]),
        ]);
    }

    /**
     * Daily message counts for the last two weeks.
     *
     * @return list<array{label: string, count: int}>
     */
    private function messageTrend(CarbonInterface $now): array
    {
        $start = $now->copy()->subDays(13)->startOfDay();

        $perDay = Message::query()
            ->where('created_at', '>=', $start)
            ->pluck('created_at')
            ->countBy(fn (CarbonInterface $createdAt): string => $createdAt->toDateString());

        return collect(range(0, 13))
            ->map(function (int $offset) use ($start, $perDay): array {
                $date = $start->copy()->addDays($offset);

                return [
                    'label' => $date->format('M j'),
                    'count' => (int) ($perDay[$date->toDateString()] ?? 0),
                ];
            })
            ->all();
    }

    /**
     * Message counts for the last six calendar months.
     *
     * @return list<array{label: string, count: int}>
     */
    private function monthlyMessages(CarbonInterface $now): array
    {
        $start = $now->copy()->startOfMonth()->subMonthsNoOverflow(5);

        $perMonth = Message::query()
            ->where('created_at', '>=', $start)
            ->pluck('created_at')
            ->countBy(fn (CarbonInterface $createdAt): string => $createdAt->format('Y-m'));

        return collect(range(0, 5))
            ->map(function (int $offset) use ($start, $perMonth): array {
                $month = $start->copy()->addMonthsNoOverflow($offset);

                return [
                    'label' => $month->format('M'),
                    'count' => (int) ($perMonth[$month->format('Y-m')] ?? 0),
                ];
            })
            ->all();
    }
}
