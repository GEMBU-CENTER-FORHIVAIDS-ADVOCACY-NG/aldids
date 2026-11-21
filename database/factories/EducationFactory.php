<?php

namespace Database\Factories;

use App\Models\Education;
use Illuminate\Database\Eloquent\Factories\Factory;

/**
 * @extends Factory<Education>
 */
class EducationFactory extends Factory
{
    public function definition(): array
    {
        return [
            'institution' => $this->faker->company(),
            'title' => 'BSc in '.$this->faker->word(),
            'description' => $this->faker->sentence(),
            'start_date' => $this->faker->dateTimeBetween('-8 years', '-4 years'),
            'end_date' => $this->faker->dateTimeBetween('-4 years', '-1 year'),
            'credential_url' => $this->faker->url(),
            'sort_order' => 0,
        ];
    }
}
