<?php

namespace Database\Factories;

use App\Models\SiteSetting;
use Illuminate\Database\Eloquent\Factories\Factory;

/**
 * @extends Factory<SiteSetting>
 */
class SiteSettingFactory extends Factory
{
    public function definition(): array
    {
        return [
            'hero_headline' => $this->faker->sentence(6),
            'hero_subheadline' => $this->faker->sentence(12),
            'hero_cta_text' => 'View Work',
            'hero_cta_url' => '/projects',
            'about_title' => 'About Me',
            'about_body' => $this->faker->paragraph(),
            'public_email' => $this->faker->safeEmail(),
            'phone' => $this->faker->phoneNumber(),
            'location' => $this->faker->city(),
            'site_title' => 'Developer Portfolio',
            'meta_description' => $this->faker->sentence(),
            'available_for_hire' => true,
            'availability_label' => 'Available for new projects',
        ];
    }
}
