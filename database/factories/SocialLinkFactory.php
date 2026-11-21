<?php

namespace Database\Factories;

use App\Models\SocialLink;
use Illuminate\Database\Eloquent\Factories\Factory;

/**
 * @extends Factory<SocialLink>
 */
class SocialLinkFactory extends Factory
{
    public function definition(): array
    {
        $platform = $this->faker->randomElement(['GitHub', 'LinkedIn', 'Twitter', 'Instagram', 'Facebook', 'YouTube']);

        return [
            'platform' => $platform,
            'url' => 'https://'.strtolower($platform).'.com/'.$this->faker->userName,
            'icon' => null,
            'sort_order' => 0,
            'is_visible' => true,
        ];
    }
}
