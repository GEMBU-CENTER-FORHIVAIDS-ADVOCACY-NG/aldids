<?php

namespace Database\Seeders;

use App\Models\Service;
use Illuminate\Database\Seeder;
use Illuminate\Support\Facades\Cache;

class ServiceSeeder extends Seeder
{
    public function run(): void
    {
        $services = [
            [
                'title' => 'Custom Web Application Development',
                'description' => 'Purpose-built Laravel applications for real business needs, from invoicing and loan management to healthcare and online examination systems.',
                'icon' => '💻',
                'sort_order' => 1,
            ],
            [
                'title' => 'Business Management Systems',
                'description' => 'Streamline day-to-day operations with secure dashboards, tailored workflows, reporting, and tools that fit the way your organization works.',
                'icon' => '⚙️',
                'sort_order' => 2,
            ],
            [
                'title' => 'Healthcare & Education Platforms',
                'description' => 'Digital platforms for patient care, clinic operations, online examinations, automatic grading, and publishing results.',
                'icon' => '🏥',
                'sort_order' => 3,
            ],
            [
                'title' => 'Websites & Booking Portals',
                'description' => 'Responsive websites and portals that showcase your business and support enquiries, room bookings, restaurant reservations, and more.',
                'icon' => '🌐',
                'sort_order' => 4,
            ],
        ];

        foreach ($services as $service) {
            Service::updateOrCreate(
                ['title' => $service['title']],
                [...$service, 'is_visible' => true],
            );
        }

        Cache::forget('portfolio.home');
    }
}
