<?php

namespace Database\Seeders;

use App\Models\Certification;
use App\Models\Education;
use App\Models\Experience;
use App\Models\Message;
use App\Models\Project;
use App\Models\ProjectImage;
use App\Models\Service;
use App\Models\SiteSetting;
use App\Models\Skill;
use App\Models\SocialLink;
use App\Models\Testimonial;
use Illuminate\Database\Seeder;

class PortfolioSeeder extends Seeder
{
    public function run(): void
    {
        // Skills
        $skills = [
            ['name' => 'PHP', 'category' => 'Backend', 'proficiency' => 95, 'sort_order' => 1],
            ['name' => 'Laravel', 'category' => 'Backend', 'proficiency' => 95, 'sort_order' => 2],
            ['name' => 'JavaScript', 'category' => 'Frontend', 'proficiency' => 90, 'sort_order' => 3],
            ['name' => 'TypeScript', 'category' => 'Frontend', 'proficiency' => 85, 'sort_order' => 4],
            ['name' => 'React', 'category' => 'Frontend', 'proficiency' => 90, 'sort_order' => 5],
            ['name' => 'Tailwind CSS', 'category' => 'Frontend', 'proficiency' => 90, 'sort_order' => 6],
            ['name' => 'MySQL', 'category' => 'Database', 'proficiency' => 85, 'sort_order' => 7],
            ['name' => 'PostgreSQL', 'category' => 'Database', 'proficiency' => 80, 'sort_order' => 8],
            ['name' => 'Redis', 'category' => 'Database', 'proficiency' => 75, 'sort_order' => 9],
            ['name' => 'Docker', 'category' => 'DevOps', 'proficiency' => 80, 'sort_order' => 10],
            ['name' => 'AWS', 'category' => 'DevOps', 'proficiency' => 75, 'sort_order' => 11],
            ['name' => 'Git', 'category' => 'Tools', 'proficiency' => 90, 'sort_order' => 12],
            ['name' => 'Figma', 'category' => 'Tools', 'proficiency' => 70, 'sort_order' => 13],
        ];

        $skillModels = [];
        foreach ($skills as $skill) {
            $skillModels[] = Skill::create($skill);
        }

        // Projects
        $projectsData = [
            [
                'title' => 'E-Commerce Platform',
                'slug' => 'e-commerce-platform',
                'summary' => 'A full-featured e-commerce platform with real-time inventory management.',
                'description' => 'Built a comprehensive e-commerce solution with Laravel and React, featuring real-time inventory tracking, payment processing, and an admin dashboard for managing products and orders.',
                'live_url' => 'https://example-shop.com',
                'repo_url' => 'https://github.com/example/ecommerce',
                'role' => 'Full Stack Developer',
                'status' => 'published',
                'is_featured' => true,
                'sort_order' => 1,
            ],
            [
                'title' => 'Task Management App',
                'slug' => 'task-management-app',
                'summary' => 'Collaborative task management with real-time updates and team features.',
                'description' => 'Developed a project management tool with real-time collaboration, drag-and-drop task boards, and team communication features using Laravel WebSockets and React.',
                'live_url' => 'https://taskflow.app',
                'repo_url' => 'https://github.com/example/taskflow',
                'role' => 'Lead Developer',
                'status' => 'published',
                'is_featured' => true,
                'sort_order' => 2,
            ],
            [
                'title' => 'Analytics Dashboard',
                'slug' => 'analytics-dashboard',
                'summary' => 'Real-time analytics dashboard with customizable widgets and reports.',
                'description' => 'Created an analytics platform with real-time data visualization, custom report generation, and automated insights using Laravel, React, and Chart.js.',
                'live_url' => 'https://analytics.example.com',
                'repo_url' => 'https://github.com/example/analytics',
                'role' => 'Frontend Developer',
                'status' => 'published',
                'is_featured' => false,
                'sort_order' => 3,
            ],
            [
                'title' => 'API Gateway Service',
                'slug' => 'api-gateway-service',
                'summary' => 'Microservices API gateway with rate limiting and authentication.',
                'description' => 'Designed and implemented an API gateway handling authentication, rate limiting, request routing, and response caching for a microservices architecture.',
                'live_url' => null,
                'repo_url' => 'https://github.com/example/api-gateway',
                'role' => 'Backend Developer',
                'status' => 'published',
                'is_featured' => false,
                'sort_order' => 4,
            ],
        ];

        $projectModels = [];
        foreach ($projectsData as $project) {
            $projectModels[] = Project::create($project);
        }

        // Assign skills to projects
        $projectModels[0]->skills()->attach([$skillModels[0], $skillModels[1], $skillModels[3], $skillModels[4], $skillModels[6]]);
        $projectModels[1]->skills()->attach([$skillModels[0], $skillModels[1], $skillModels[3], $skillModels[4], $skillModels[9]]);
        $projectModels[2]->skills()->attach([$skillModels[0], $skillModels[1], $skillModels[3], $skillModels[4], $skillModels[7]]);
        $projectModels[3]->skills()->attach([$skillModels[0], $skillModels[1], $skillModels[9], $skillModels[10]]);

        // Project images
        foreach ($projectModels as $index => $project) {
            ProjectImage::factory()->count(3)->create(['project_id' => $project->id]);
        }

        // Experiences
        Experience::create([
            'company' => 'Tech Solutions Inc.',
            'position' => 'Senior Full Stack Developer',
            'description' => 'Leading development of web applications using Laravel and React. Mentoring junior developers and implementing best practices.',
            'location' => 'San Francisco, CA',
            'start_date' => '2022-01-01',
            'is_current' => true,
            'sort_order' => 1,
        ]);

        Experience::create([
            'company' => 'Digital Agency Co.',
            'position' => 'Full Stack Developer',
            'description' => 'Developed custom web solutions for clients across various industries. Worked with Laravel, Vue.js, and MySQL.',
            'location' => 'New York, NY',
            'start_date' => '2019-06-01',
            'end_date' => '2021-12-31',
            'is_current' => false,
            'sort_order' => 2,
        ]);

        // Education
        Education::create([
            'institution' => 'University of Technology',
            'title' => 'B.Sc. Computer Science',
            'description' => 'Focused on software engineering, algorithms, and web development.',
            'start_date' => '2015-09-01',
            'end_date' => '2019-05-31',
            'sort_order' => 1,
        ]);

        // Certifications
        Certification::create([
            'institution' => 'Laravel',
            'title' => 'Laravel Certification',
            'description' => 'Official Laravel certification demonstrating expertise in the framework.',
            'start_date' => '2023-03-15',
            'sort_order' => 1,
        ]);

        // Services
        Service::create([
            'title' => 'Web Development',
            'description' => 'Custom web applications built with modern technologies like Laravel and React.',
            'sort_order' => 1,
        ]);

        Service::create([
            'title' => 'API Development',
            'description' => 'RESTful and GraphQL APIs designed for scalability and performance.',
            'sort_order' => 2,
        ]);

        Service::create([
            'title' => 'Consulting',
            'description' => 'Technical consulting for architecture, code review, and best practices.',
            'sort_order' => 3,
        ]);

        // Testimonials
        Testimonial::create([
            'author_name' => 'John Smith',
            'author_role' => 'CEO at TechStart',
            'quote' => 'Exceptional developer who delivered our project ahead of schedule with outstanding quality.',
            'sort_order' => 1,
        ]);

        Testimonial::create([
            'author_name' => 'Sarah Johnson',
            'author_role' => 'Product Manager at InnovateCo',
            'quote' => 'Highly skilled and professional. The attention to detail and code quality was impressive.',
            'sort_order' => 2,
        ]);

        // Social Links
        SocialLink::create([
            'platform' => 'GitHub',
            'url' => 'https://github.com/developer',
            'sort_order' => 1,
        ]);

        SocialLink::create([
            'platform' => 'LinkedIn',
            'url' => 'https://linkedin.com/in/developer',
            'sort_order' => 2,
        ]);

        SocialLink::create([
            'platform' => 'Twitter',
            'url' => 'https://twitter.com/developer',
            'sort_order' => 3,
        ]);

        // Site Settings
        SiteSetting::create([
            'hero_headline' => 'Full Stack Developer',
            'hero_subheadline' => 'Building modern web applications with Laravel & React',
            'hero_cta_text' => 'View My Work',
            'hero_cta_url' => '/#projects',
            'about_title' => 'About Me',
            'about_body' => 'I\'m a passionate full stack developer with expertise in Laravel and React. I build scalable web applications and love solving complex problems with elegant solutions.',
            'public_email' => 'hello@example.com',
            'location' => 'San Francisco, CA',
            'site_title' => 'Developer Portfolio',
            'meta_description' => 'Full Stack Developer specializing in Laravel and React',
            'available_for_hire' => true,
            'availability_label' => 'Available for hire',
        ]);

        // Messages
        Message::factory()->count(5)->create();
    }
}
