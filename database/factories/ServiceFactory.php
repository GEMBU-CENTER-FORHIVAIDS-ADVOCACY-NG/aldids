<?php

namespace Database\Factories;

use App\Models\Service;
use Illuminate\Database\Eloquent\Factories\Factory;

/**
 * @extends Factory<Service>
 */
class ServiceFactory extends Factory
{
    public function definition(): array
    {
        return [
            'title' => $this->faker->randomElement([
                'Web Development', 'Mobile Apps', 'UI/UX Design', 'API Development',
                'Cloud Solutions', 'Consulting', 'Performance Optimization',
            ]),
            'description' => $this->faker->paragraphs(2, true),
            'icon' => null,
            'sort_order' => 0,
            'is_visible' => true,
        ];
    }
}
