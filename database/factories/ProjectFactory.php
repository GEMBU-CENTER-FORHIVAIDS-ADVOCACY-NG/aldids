<?php

namespace Database\Factories;

use App\Models\Project;
use Illuminate\Database\Eloquent\Factories\Factory;
use Illuminate\Support\Str;

/**
 * @extends Factory<Project>
 */
class ProjectFactory extends Factory
{
    public function definition(): array
    {
        $title = rtrim($this->faker->sentence(4), '.');

        return [
            'title' => $title,
            'slug' => Str::slug($title),
            'summary' => $this->faker->sentence(10),
            'description' => $this->faker->paragraphs(3, true),
            'thumbnail' => null,
            'live_url' => $this->faker->url,
            'repo_url' => 'https://github.com/'.$this->faker->userName.'/'.Str::slug($title),
            'video_url' => null,
            'role' => $this->faker->randomElement(['Full Stack Developer', 'Frontend Developer', 'Backend Developer', 'Lead Developer']),
            'status' => $this->faker->randomElement(['draft', 'published', 'published']),
            'is_featured' => $this->faker->boolean(30),
            'sort_order' => 0,
            'started_at' => $this->faker->dateTimeBetween('-2 years', '-6 months'),
            'completed_at' => $this->faker->dateTimeBetween('-6 months', 'now'),
        ];
    }

    public function published(): static
    {
        return $this->state(fn (array $attributes) => [
            'status' => 'published',
        ]);
    }

    public function featured(): static
    {
        return $this->state(fn (array $attributes) => [
            'is_featured' => true,
            'status' => 'published',
        ]);
    }
}
