<?php

namespace Database\Factories;

use App\Models\Experience;
use Illuminate\Database\Eloquent\Factories\Factory;

/**
 * @extends Factory<Experience>
 */
class ExperienceFactory extends Factory
{
    public function definition(): array
    {
        $isCurrent = $this->faker->boolean(30);

        return [
            'company' => $this->faker->company(),
            'position' => $this->faker->jobTitle(),
            'description' => $this->faker->paragraphs(2, true),
            'location' => $this->faker->city().', '.$this->faker->country(),
            'start_date' => $this->faker->dateTimeBetween('-5 years', '-1 year'),
            'end_date' => $isCurrent ? null : $this->faker->dateTimeBetween('-1 year', 'now'),
            'is_current' => $isCurrent,
            'sort_order' => 0,
        ];
    }
}
