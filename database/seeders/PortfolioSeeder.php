<?php

namespace Database\Seeders;

use App\Models\Experience;
use App\Models\Message;
use App\Models\Project;
use App\Models\SiteSetting;
use App\Models\Skill;
use App\Models\SocialLink;
use Illuminate\Database\Seeder;
use Illuminate\Support\Facades\Cache;
use Illuminate\Support\Facades\File;

/**
 * Seeds the portfolio with the content imported from the live
 * aldidng_portfolio database (aldids.ng).
 */
class PortfolioSeeder extends Seeder
{
    public function run(): void
    {
        $this->seedSkills();
        $this->seedProjects();
        $this->seedExperiences();
        $this->call(ServiceSeeder::class);
        $this->seedSettings();
        $this->seedSocialLinks();
        $this->seedMessages();
    }

    private function seedSkills(): void
    {
        $skills = [
            ['name' => 'Laravel', 'category' => 'Backend', 'sort_order' => 1],
            ['name' => 'Filament', 'category' => 'Backend', 'sort_order' => 2],
            ['name' => 'Tailwind CSS', 'category' => 'Frontend', 'sort_order' => 3],
            ['name' => 'React', 'category' => 'Frontend', 'sort_order' => 4],
        ];

        foreach ($skills as $skill) {
            Skill::updateOrCreate(
                ['name' => $skill['name']],
                [
                    ...$skill,
                    'proficiency' => null,
                    'is_visible' => true,
                ],
            );
        }
    }

    private function seedProjects(): void
    {
        $this->copyProjectImages();

        $skillIds = Skill::pluck('id', 'name');

        $projects = [
            [
                'title' => 'LEEVA INVOICING',
                'slug' => 'leeva-invoicing',
                'summary' => 'Professional invoicing for individuals, startups, and growing businesses — fast, secure, and simple.',
                'description' => '<p>Leeva invoicing is designed for individuals, startups, and growing businesses. Leeva delivers professional invoicing that is fast, secure, and simple so you can focus on what truly matters — getting paid and growing your business.</p>',
                'thumbnail' => 'https://raw.githubusercontent.com/aldids01/leevainvoice/version-2/public/images/leeva_cover.png',
                'live_url' => 'https://leevainvoicing.com',
                'repo_url' => null,
                'video_url' => null,
                'role' => null,
                'status' => 'published',
                'is_featured' => true,
                'sort_order' => 2,
                'started_at' => '2025-06-23',
                'completed_at' => '2026-01-30',
                'timestamps' => ['2026-04-23 15:30:48', '2026-04-23 15:30:48'],
                'skills' => ['Laravel', 'Filament', 'Tailwind CSS'],
            ],
            [
                'title' => 'Digital Affidavit',
                'slug' => 'digital-affidavit',
                'summary' => 'Instantly generate certified, legally structured affidavit forms without visiting a lawyer\'s office.',
                'description' => '<p>Users instantly generate certified, legally structured forms without visiting a lawyer\'s office or typing from scratch.</p><p><strong>Document types covered:</strong></p><ul><li>Loss of documents</li><li>Age declaration</li><li>Name publication</li><li>Next of kin declaration</li></ul>',
                'thumbnail' => 'https://raw.githubusercontent.com/aldids01/affidavit/master/image.png',
                'live_url' => 'https://affidavit.dominicnjoku.com/admin/login',
                'repo_url' => null,
                'video_url' => null,
                'role' => null,
                'status' => 'published',
                'is_featured' => true,
                'sort_order' => 3,
                'started_at' => '2024-01-23',
                'completed_at' => '2024-02-29',
                'timestamps' => ['2026-04-23 15:45:12', '2026-04-23 15:51:19'],
                'skills' => ['Laravel', 'Filament', 'Tailwind CSS'],
            ],
            [
                'title' => 'Loans System',
                'slug' => 'loans-system',
                'summary' => 'A cloud-based loan management system covering the entire lending lifecycle, from application to reporting.',
                'description' => '<p>GECHAAN SOCIETY is a comprehensive, cloud-based loan management system designed to streamline the entire lending lifecycle — from loan application and credit assessment to disbursement, repayment tracking, and reporting.</p>',
                'thumbnail' => 'projects/loans-system.jpg',
                'live_url' => 'https://apps.gechaan.com',
                'repo_url' => null,
                'video_url' => null,
                'role' => null,
                'status' => 'published',
                'is_featured' => true,
                'sort_order' => 4,
                'started_at' => '2021-10-23',
                'completed_at' => '2022-01-23',
                'timestamps' => ['2026-04-23 15:58:48', '2026-04-23 16:04:01'],
                'skills' => ['Laravel', 'Filament', 'Tailwind CSS'],
            ],
            [
                'title' => 'Exam System',
                'slug' => 'exam-system',
                'summary' => 'Conduct examinations online with automatic grading and instant results.',
                'description' => '<p>The Exam System is a full-stack web application to conduct examinations entirely online. It replaces manual, paper-based testing with a structured digital environment, and results are computed and published automatically.</p>',
                'thumbnail' => 'https://raw.githubusercontent.com/aldids01/examsystem/main/image.png',
                'live_url' => 'https://examsystem.free.laravel.cloud',
                'repo_url' => null,
                'video_url' => null,
                'role' => null,
                'status' => 'published',
                'is_featured' => true,
                'sort_order' => 5,
                'started_at' => '2026-03-23',
                'completed_at' => '2026-03-31',
                'timestamps' => ['2026-04-23 16:18:32', '2026-04-23 16:19:55'],
                'skills' => ['Laravel', 'Filament', 'Tailwind CSS'],
            ],
            [
                'title' => 'AldidsCared',
                'slug' => 'aldids-cared',
                'summary' => 'A modern healthcare management system for clinics, hospitals, and healthcare teams.',
                'description' => '<p>AldidsCared is a modern healthcare management system that streamlines patient care, billing, pharmacy, laboratory, and nursing operations in one powerful platform. Built for clinics, hospitals, and healthcare teams.</p><p><strong>Modules covered:</strong></p><ul><li>Patient management</li><li>Billing &amp; finance</li><li>Pharmacy</li><li>Laboratory</li><li>Nursing &amp; wards</li><li>Consultations</li></ul>',
                'thumbnail' => 'projects/aldids-cared.jpg',
                'live_url' => 'https://hospital.aldids.ng',
                'repo_url' => null,
                'video_url' => null,
                'role' => null,
                'status' => 'published',
                'is_featured' => true,
                'sort_order' => 1,
                'started_at' => null,
                'completed_at' => null,
                'timestamps' => ['2026-12-09 09:08:00', '2026-12-09 09:08:00'],
                'skills' => ['Laravel', 'Tailwind CSS'],
            ],
            [
                'title' => 'GECHAAN House of Hope',
                'slug' => 'gechaan-house-of-hope',
                'summary' => 'A warm, editorial hotel and restaurant site for GECHAAN House of Hope in Gembu, Mambilla.',
                'description' => '<p>GECHAAN House of Hope is a hotel and restaurant run by the Gembu Center for HIV/AIDS Advocacy Nigeria. The site presents the guest house with a calm, editorial design, from the rooms and rates to the restaurant menu, gallery and guest stories.</p><p><strong>Highlights:</strong></p><ul><li>Room types and nightly rates</li><li>Availability search and booking enquiries</li><li>Restaurant menu and table reservations</li><li>Photo gallery and guest stories</li><li>Location and contact details</li></ul><p>Built with Laravel and React.</p>',
                'thumbnail' => 'projects/gechaan-house-of-hope.jpg',
                'live_url' => 'https://hotel.aldids.ng',
                'repo_url' => null,
                'video_url' => null,
                'role' => null,
                'status' => 'published',
                'is_featured' => true,
                'sort_order' => 6,
                'started_at' => null,
                'completed_at' => null,
                'timestamps' => ['2026-12-09 09:37:00', '2026-12-09 09:37:00'],
                'skills' => ['Laravel', 'React', 'Tailwind CSS'],
            ],
        ];

        foreach ($projects as $data) {
            $skillNames = $data['skills'];
            $timestamps = $data['timestamps'];
            unset($data['skills'], $data['timestamps']);

            $project = Project::withTrashed()->updateOrCreate(
                ['slug' => $data['slug']],
                $data,
            );

            if ($project->trashed()) {
                $project->restore();
            }

            $project->forceFill([
                'created_at' => $timestamps[0],
                'updated_at' => $timestamps[1],
            ])->saveQuietly();

            $project->skills()->sync($skillIds->only($skillNames)->values()->all());
        }
    }

    /**
     * Mirror each project in the Experience timeline: the project name as
     * the company, its dates as the engagement dates, and its summary and
     * stack as the description. Projects without dates are treated as
     * current work starting on the date they were added to the portfolio.
     */
    private function seedExperiences(): void
    {
        $companies = [
            'loans-system' => 'GECHAAN SOCIETY',
        ];

        $locations = [
            'gechaan-house-of-hope' => 'Gembu, Mambilla',
        ];

        $projects = Project::query()
            ->with('skills')
            ->get()
            ->sort(function (Project $a, Project $b) {
                $dateA = ($a->started_at ?? $a->created_at)->toDateString();
                $dateB = ($b->started_at ?? $b->created_at)->toDateString();

                return $dateB <=> $dateA ?: $a->sort_order <=> $b->sort_order;
            })
            ->values();

        foreach ($projects as $index => $project) {
            $stack = $project->skills->pluck('name')->implode(', ');

            Experience::updateOrCreate(
                [
                    'company' => $companies[$project->slug] ?? $project->title,
                    'position' => $project->role ?: 'Full Stack Developer',
                    'start_date' => ($project->started_at ?? $project->created_at)->toDateString(),
                ],
                [
                    'description' => trim($project->summary.($stack ? ' Built with '.$stack.'.' : '')),
                    'location' => $locations[$project->slug] ?? null,
                    'end_date' => $project->completed_at?->toDateString(),
                    'is_current' => $project->completed_at === null,
                    'sort_order' => $index + 1,
                ],
            );
        }

        Cache::forget('portfolio.home');
    }

    /**
     * Copy the imported project cover images from the seeder assets into
     * the public storage disk so the seeded projects have their thumbnails.
     */
    private function copyProjectImages(): void
    {
        $source = database_path('seeders/assets/projects');
        $target = storage_path('app/public/projects');

        if (! File::isDirectory($source)) {
            return;
        }

        File::ensureDirectoryExists($target);

        foreach (File::files($source) as $file) {
            File::copy($file->getPathname(), $target.'/'.$file->getFilename());
        }
    }

    private function seedSettings(): void
    {
        $settings = SiteSetting::firstOrNew([]);

        $settings->fill([
            'hero_headline' => 'Full Stack Developer',
            'hero_subheadline' => 'I build fast, secure web applications with Laravel, Filament, and Tailwind CSS.',
            'hero_cta_text' => 'View my work',
            'hero_cta_url' => '/projects',
            'about_title' => 'About ALDIDS',
            'about_body' => '<p>I&rsquo;m Nchandom Alpha Elias, the developer behind <strong>ALDIDS (Alpha Digital Developers)</strong>. I build fast, secure web applications with Laravel, Filament, and Tailwind CSS — from invoicing platforms and digital affidavit systems to loan management tools and online exam systems.</p>',
            'public_email' => 'nchandoms@gmail.com',
            'location' => null,
            'phone' => null,
            'resume_file' => null,
            'site_title' => 'ALDIDS — Alpha Digital Developers',
            'meta_description' => 'ALDIDS (Alpha Digital Developers) builds fast, secure web applications with Laravel, Filament, and Tailwind CSS.',
            'og_image' => null,
            'available_for_hire' => true,
            'availability_label' => 'Available for new projects',
        ]);

        $settings->save();
    }

    private function seedSocialLinks(): void
    {
        $links = [
            ['platform' => 'GitHub', 'url' => 'https://github.com/aldids01', 'sort_order' => 1],
            ['platform' => 'WhatsApp', 'url' => 'https://wa.me/2348080990067', 'sort_order' => 2],
        ];

        // The Website link was replaced by WhatsApp; drop the legacy row so
        // re-seeding an existing database does not leave it behind.
        SocialLink::where('platform', 'Website')
            ->where('url', 'https://aldids.ng')
            ->delete();

        foreach ($links as $link) {
            SocialLink::updateOrCreate(
                ['platform' => $link['platform']],
                [...$link, 'is_visible' => true],
            );
        }
    }

    private function seedMessages(): void
    {
        $message = Message::withTrashed()->firstOrNew([
            'email' => 'alphaeliasnchandom@gmail.com',
            'subject' => 'Testing',
            'message' => 'Testing Greeting',
        ]);

        $message->fill([
            'name' => 'Alpha Elias',
            'ip_address' => null,
            'user_agent' => null,
            'read_at' => '2026-04-02 10:50:10',
            'is_starred' => false,
            'is_spam' => false,
        ]);

        $message->save();

        if ($message->trashed()) {
            $message->restore();
        }

        $message->forceFill([
            'created_at' => '2026-04-02 10:50:10',
            'updated_at' => '2026-04-02 10:50:10',
        ])->saveQuietly();
    }
}
