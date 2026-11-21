<?php

use App\Models\Project;

test('sitemap generates valid xml', function () {
    $response = $this->get(route('sitemap'));

    $response->assertOk();
    $response->assertHeader('Content-Type', 'application/xml');
});

test('sitemap includes home page', function () {
    $response = $this->get(route('sitemap'));

    $content = $response->getContent();
    expect($content)->toContain(url('/'));
});

test('sitemap includes projects index', function () {
    $response = $this->get(route('sitemap'));

    $content = $response->getContent();
    expect($content)->toContain(url('/projects'));
});

test('sitemap includes contact page', function () {
    $response = $this->get(route('sitemap'));

    $content = $response->getContent();
    expect($content)->toContain(url('/contact'));
});

test('sitemap includes published project pages', function () {
    $project = Project::factory()->create([
        'slug' => 'test-project',
        'status' => 'published',
    ]);

    $response = $this->get(route('sitemap'));

    $content = $response->getContent();
    expect($content)->toContain(url('/projects/test-project'));
});

test('sitemap does not include draft projects', function () {
    Project::factory()->create([
        'slug' => 'draft-project',
        'status' => 'draft',
    ]);

    $response = $this->get(route('sitemap'));

    $content = $response->getContent();
    expect($content)->not->toContain('draft-project');
});
