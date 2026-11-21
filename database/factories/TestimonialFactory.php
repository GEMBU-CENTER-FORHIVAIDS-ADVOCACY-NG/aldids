<?php

namespace Database\Factories;

use App\Models\Testimonial;
use Illuminate\Database\Eloquent\Factories\Factory;

/**
 * @extends Factory<Testimonial>
 */
class TestimonialFactory extends Factory
{
    public function definition(): array
    {
        return [
            'author_name' => $this->faker->name(),
            'author_role' => $this->faker->jobTitle().' at '.$this->faker->company(),
            'avatar' => null,
            'quote' => $this->faker->paragraphs(2, true),
            'is_visible' => true,
            'sort_order' => 0,
        ];
    }
}
