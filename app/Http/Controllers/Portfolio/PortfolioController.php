<?php

namespace App\Http\Controllers\Portfolio;

use App\Http\Controllers\Controller;
use App\Models\Certification;
use App\Models\Education;
use App\Models\Experience;
use App\Models\Project;
use App\Models\Service;
use App\Models\SiteSetting;
use App\Models\Skill;
use App\Models\SocialLink;
use App\Models\Testimonial;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Cache;
use Inertia\Inertia;
use Inertia\Response;

class PortfolioController extends Controller
{
    public function index(): Response
    {
        $data = Cache::remember('portfolio.home', now()->addMinutes(60), function () {
            $settings = SiteSetting::getInstance();

            // Cache plain arrays only: Eloquent models / collections are not
            // unserializable from the cache (see cache.serializable_classes),
            // and would come back as __PHP_Incomplete_Class objects.
            return [
                'settings' => $settings->toArray(),
                'skills' => Skill::visible()
                    ->ordered()
                    ->get()
                    ->groupBy('category')
                    ->toArray(),
                'featuredProjects' => Project::published()
                    ->featured()
                    ->with(['skills'])
                    ->ordered()
                    ->take(6)
                    ->get()
                    ->toArray(),
                'projectCount' => Project::published()->count(),
                'services' => Service::visible()
                    ->ordered()
                    ->get()
                    ->toArray(),
                'experiences' => Experience::ordered()
                    ->get()
                    ->toArray(),
                'educations' => Education::ordered()
                    ->get()
                    ->toArray(),
                'certifications' => Certification::ordered()
                    ->get()
                    ->toArray(),
                'testimonials' => Testimonial::visible()
                    ->ordered()
                    ->get()
                    ->toArray(),
                'socialLinks' => SocialLink::visible()
                    ->ordered()
                    ->get()
                    ->toArray(),
                'seo' => [
                    'title' => $settings->site_title ?? config('app.name'),
                    'description' => $settings->meta_description ?? 'Developer portfolio showcasing projects, skills, and experience.',
                    'ogImage' => $settings->og_image ? asset($settings->og_image) : null,
                ],
            ];
        });

        return Inertia::render('portfolio/home', $data);
    }

    public function projects(Request $request): Response
    {
        $settings = SiteSetting::getInstance();
        $query = Project::published()
            ->with(['skills'])
            ->ordered();

        // Filter by search query (title or summary)
        if ($request->filled('search')) {
            $search = $request->search;
            $query->where(function ($q) use ($search) {
                $q->where('title', 'like', "%{$search}%")
                    ->orWhere('summary', 'like', "%{$search}%");
            });
        }

        // Filter by skill name
        if ($request->filled('skill')) {
            $skill = $request->skill;
            $query->whereHas('skills', function ($q) use ($skill) {
                $q->where('name', $skill);
            });
        }

        $projects = $query->paginate(12);

        $categories = Skill::visible()
            ->ordered()
            ->get()
            ->groupBy('category');

        return Inertia::render('portfolio/projects/index', [
            'projects' => $projects,
            'categories' => $categories,
            'filters' => [
                'search' => $request->string('search')->value(),
                'skill' => $request->string('skill')->value(),
            ],
            'seo' => [
                'title' => 'Projects - '.($settings->site_title ?? config('app.name')),
                'description' => 'Explore my projects and work samples.',
                'ogImage' => $settings->og_image ? asset($settings->og_image) : null,
            ],
        ]);
    }

    public function project(string $slug): Response
    {
        $project = Project::where('slug', $slug)
            ->where('status', 'published')
            ->with(['images', 'skills'])
            ->firstOrFail();

        $settings = SiteSetting::getInstance();

        // Get adjacent projects for navigation
        $allProjects = Project::published()->ordered()->pluck('slug')->toArray();
        $currentIndex = array_search($slug, $allProjects, true);
        $prevProject = is_int($currentIndex) ? ($allProjects[$currentIndex - 1] ?? null) : null;
        $nextProject = is_int($currentIndex) ? ($allProjects[$currentIndex + 1] ?? null) : null;

        $ogImage = $project->thumbnail_url;

        return Inertia::render('portfolio/projects/show', [
            'project' => $project,
            'prevProject' => $prevProject,
            'nextProject' => $nextProject,
            'seo' => [
                'title' => $project->title.' - '.($settings->site_title ?? config('app.name')),
                'description' => $project->summary ?? 'View details of this project.',
                'ogImage' => $ogImage,
            ],
        ]);
    }

    public function contact(): Response
    {
        $settings = SiteSetting::getInstance();
        $socialLinks = SocialLink::visible()->ordered()->get();

        return Inertia::render('portfolio/contact', [
            'settings' => $settings,
            'socialLinks' => $socialLinks,
            'seo' => [
                'title' => 'Contact - '.($settings->site_title ?? config('app.name')),
                'description' => 'Get in touch with me for projects, collaborations, or just to say hello.',
                'ogImage' => $settings->og_image ? asset($settings->og_image) : null,
            ],
        ]);
    }
}
