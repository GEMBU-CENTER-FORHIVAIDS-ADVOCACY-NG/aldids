<?php

use App\Models\Message;
use App\Models\Project;
use App\Models\User;

test('guests cannot access admin routes', function () {
    $response = $this->get(route('admin.dashboard'));
    $response->assertRedirect(route('login'));

    $response = $this->get(route('admin.projects.index'));
    $response->assertRedirect(route('login'));

    $response = $this->get(route('admin.messages.index'));
    $response->assertRedirect(route('login'));
});

test('non-admin users cannot access admin routes', function () {
    $user = User::factory()->create(['is_admin' => false]);
    $this->actingAs($user);

    $response = $this->get(route('admin.dashboard'));
    $response->assertForbidden();

    $response = $this->get(route('admin.projects.index'));
    $response->assertForbidden();

    $response = $this->get(route('admin.messages.index'));
    $response->assertForbidden();
});

test('admin users can access admin routes', function () {
    $admin = User::factory()->admin()->create();
    $this->actingAs($admin);

    $response = $this->get(route('admin.dashboard'));
    $response->assertOk();

    $response = $this->get(route('admin.projects.index'));
    $response->assertOk();

    $response = $this->get(route('admin.messages.index'));
    $response->assertOk();

    $response = $this->get(route('admin.skills.index'));
    $response->assertOk();

    $response = $this->get(route('admin.experiences.index'));
    $response->assertOk();

    $response = $this->get(route('admin.educations.index'));
    $response->assertOk();

    $response = $this->get(route('admin.certifications.index'));
    $response->assertOk();

    $response = $this->get(route('admin.services.index'));
    $response->assertOk();

    $response = $this->get(route('admin.testimonials.index'));
    $response->assertOk();

    $response = $this->get(route('admin.social-links.index'));
    $response->assertOk();

    $response = $this->get(route('admin.settings.edit'));
    $response->assertOk();
});

test('non-admin cannot create projects', function () {
    $user = User::factory()->create(['is_admin' => false]);
    $this->actingAs($user);

    $response = $this->post(route('admin.projects.store'), [
        'title' => 'Test Project',
        'status' => 'published',
    ]);

    $response->assertForbidden();
});

test('non-admin cannot delete projects', function () {
    $user = User::factory()->create(['is_admin' => false]);
    $this->actingAs($user);

    $project = Project::factory()->create();

    $response = $this->delete(route('admin.projects.destroy', $project));

    $response->assertForbidden();
});

test('non-admin cannot access messages', function () {
    $user = User::factory()->create(['is_admin' => false]);
    $this->actingAs($user);

    $message = Message::factory()->create();

    $response = $this->get(route('admin.messages.show', $message));
    $response->assertForbidden();

    $response = $this->delete(route('admin.messages.destroy', $message));
    $response->assertForbidden();
});
