<?php

use App\Models\User;
use Inertia\Testing\AssertableInertia as Assert;

test('admin create routes open the inline create form on the index page', function (string $route, string $component) {
    $this->actingAs(User::factory()->admin()->create());

    $this->get(route($route))
        ->assertOk()
        ->assertInertia(fn (Assert $page) => $page
            ->component($component)
            ->where('showCreateForm', true));
})->with([
    'skills' => ['admin.skills.create', 'admin/skills/index'],
    'experiences' => ['admin.experiences.create', 'admin/experiences/index'],
    'services' => ['admin.services.create', 'admin/services/index'],
    'testimonials' => ['admin.testimonials.create', 'admin/testimonials/index'],
    'social links' => ['admin.social-links.create', 'admin/social-links/index'],
]);
