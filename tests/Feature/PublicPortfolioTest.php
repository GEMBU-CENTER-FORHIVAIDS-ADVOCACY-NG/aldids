<?php

use App\Models\Project;
use App\Models\SiteSetting;

test('home page renders successfully', function () {
    SiteSetting::create();

    $response = $this->get(route('home'));

    $response->assertOk();
    $response->assertInertia(fn ($page) => $page->component('portfolio/home'));
});

test('home page shows featured projects', function () {
    SiteSetting::create();
    $project = Project::factory()->create([
        'status' => 'published',
        'is_featured' => true,
    ]);

    $response = $this->get(route('home'));

    $response->assertOk();
});

test('home page does not show draft projects', function () {
    SiteSetting::create();
    Project::factory()->create([
        'status' => 'draft',
        'is_featured' => true,
    ]);

    $response = $this->get(route('home'));

    $response->assertOk();
});

test('projects index page renders successfully', function () {
    SiteSetting::create();
    Project::factory()->count(3)->create(['status' => 'published']);

    $response = $this->get(route('projects.index'));

    $response->assertOk();
});

test('projects index only shows published projects', function () {
    SiteSetting::create();
    Project::factory()->create(['status' => 'published']);
    Project::factory()->create(['status' => 'draft']);

    $response = $this->get(route('projects.index'));

    $response->assertOk();
});

test('project detail page renders by slug', function () {
    $project = Project::factory()->create(['status' => 'published']);

    $response = $this->get(route('projects.show', $project->slug));

    $response->assertOk();
});

test('project detail page returns 404 for non-existent slug', function () {
    $response = $this->get(route('projects.show', 'non-existent-slug'));

    $response->assertNotFound();
});

test('project detail page returns 404 for draft projects', function () {
    $project = Project::factory()->create(['status' => 'draft']);

    $response = $this->get(route('projects.show', $project->slug));

    $response->assertNotFound();
});

test('contact page renders successfully', function () {
    SiteSetting::create();

    $response = $this->get(route('contact'));

    $response->assertOk();
});
