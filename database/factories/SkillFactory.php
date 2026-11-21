<?php

namespace Database\Factories;

use App\Models\Skill;
use Illuminate\Database\Eloquent\Factories\Factory;

/**
 * @extends Factory<Skill>
 */
class SkillFactory extends Factory
{
    public function definition(): array
    {
        $categories = ['Frontend', 'Backend', 'Database', 'DevOps', 'Tools', 'Mobile'];

        return [
            'name' => $this->faker->randomElement([
                'PHP', 'Laravel', 'JavaScript', 'TypeScript', 'React', 'Vue.js', 'Tailwind CSS',
                'Node.js', 'Python', 'MySQL', 'PostgreSQL', 'Redis', 'Docker', 'Git',
                'AWS', 'Linux', 'Figma', 'REST API', 'GraphQL', 'PHPUnit',
            ]),
            'category' => $this->faker->randomElement($categories),
            'icon' => null,
            'proficiency' => $this->faker->numberBetween(60, 100),
            'is_visible' => true,
            'sort_order' => 0,
        ];
    }
}
