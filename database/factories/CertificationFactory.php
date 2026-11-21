<?php

namespace Database\Factories;

use App\Models\Certification;
use Illuminate\Database\Eloquent\Factories\Factory;

/**
 * @extends Factory<Certification>
 */
class CertificationFactory extends Factory
{
    public function definition(): array
    {
        return [
            'institution' => $this->faker->company(),
            'title' => $this->faker->word().' Certification',
            'description' => $this->faker->sentence(),
            'start_date' => $this->faker->dateTimeBetween('-5 years', '-1 year'),
            'end_date' => $this->faker->optional()->dateTimeBetween('-1 year', 'now'),
            'credential_url' => $this->faker->url(),
            'sort_order' => 0,
        ];
    }
}
