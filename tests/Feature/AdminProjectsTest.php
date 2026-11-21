<?php

use App\Models\Project;
use App\Models\Skill;
use App\Models\User;
use Illuminate\Http\UploadedFile;
use Illuminate\Support\Facades\Storage;

test('admin can view projects list', function () {
    $admin = User::factory()->admin()->create();
    $this->actingAs($admin);

    Project::factory()->count(3)->create();

    $response = $this->get(route('admin.projects.index'));

    $response->assertOk();
});

test('admin can create a project', function () {
    $admin = User::factory()->admin()->create();
    $this->actingAs($admin);

    $response = $this->post(route('admin.projects.store'), [
        'title' => 'Test Project',
        'summary' => 'A test project summary.',
        'description' => 'Detailed description.',
        'status' => 'published',
        'is_featured' => true,
    ]);

    $response->assertRedirect(route('admin.projects.index'));
    $response->assertSessionHas('success');

    $this->assertDatabaseHas('projects', [
        'title' => 'Test Project',
        'slug' => 'test-project',
        'status' => 'published',
        'is_featured' => true,
    ]);
});

test('admin can create project with skills', function () {
    $admin = User::factory()->admin()->create();
    $this->actingAs($admin);

    $skill1 = Skill::factory()->create();
    $skill2 = Skill::factory()->create();

    $response = $this->post(route('admin.projects.store'), [
        'title' => 'Test Project',
        'status' => 'published',
        'skill_ids' => [$skill1->id, $skill2->id],
    ]);

    $response->assertRedirect();

    $project = Project::where('title', 'Test Project')->first();
    expect($project->skills->pluck('id')->sort()->toArray())
        ->toBe([$skill1->id, $skill2->id]);
});

test('project creation validates required fields', function () {
    $admin = User::factory()->admin()->create();
    $this->actingAs($admin);

    $response = $this->post(route('admin.projects.store'), []);

    $response->assertSessionHasErrors(['title', 'status']);
});

test('project creation validates status values', function () {
    $admin = User::factory()->admin()->create();
    $this->actingAs($admin);

    $response = $this->post(route('admin.projects.store'), [
        'title' => 'Test Project',
        'status' => 'invalid-status',
    ]);

    $response->assertSessionHasErrors(['status']);
});

test('admin can update a project', function () {
    $admin = User::factory()->admin()->create();
    $this->actingAs($admin);

    $project = Project::factory()->create();

    $response = $this->put(route('admin.projects.update', $project), [
        'title' => 'Updated Title',
        'summary' => 'Updated summary.',
        'status' => 'draft',
    ]);

    $response->assertRedirect();
    $response->assertSessionHas('success');

    $project->refresh();
    expect($project->title)->toBe('Updated Title');
    expect($project->status)->toBe('draft');
});

test('admin can delete a project', function () {
    $admin = User::factory()->admin()->create();
    $this->actingAs($admin);

    $project = Project::factory()->create();

    $response = $this->delete(route('admin.projects.destroy', $project));

    $response->assertRedirect(route('admin.projects.index'));
    $response->assertSessionHas('success');

    expect(Project::withTrashed()->find($project->id))->not->toBeNull();
});

test('admin can upload project image', function () {
    Storage::fake('public');

    $admin = User::factory()->admin()->create();
    $this->actingAs($admin);

    $project = Project::factory()->create();

    $file = UploadedFile::fake()->image('test-image.jpg', 800, 600);

    $response = $this->post(route('admin.projects.images.store', $project), [
        'image' => $file,
        'caption' => 'Test caption',
    ]);

    $response->assertRedirect();
    $response->assertSessionHas('success');

    Storage::disk('public')->assertExists('projects/'.$file->hashName());
});

test('admin cannot upload invalid image file', function () {
    $admin = User::factory()->admin()->create();
    $this->actingAs($admin);

    $project = Project::factory()->create();

    $response = $this->post(route('admin.projects.images.store', $project), [
        'image' => '',
    ]);

    $response->assertSessionHasErrors(['image']);
});

test('admin can delete project image', function () {
    Storage::fake('public');

    $admin = User::factory()->admin()->create();
    $this->actingAs($admin);

    $project = Project::factory()->create();
    $image = $project->images()->create([
        'path' => 'projects/test-image.jpg',
        'caption' => 'Test',
        'sort_order' => 1,
    ]);

    Storage::disk('public')->put($image->path, 'dummy content');

    $response = $this->delete(route('admin.projects.images.destroy', $image));

    $response->assertRedirect();
    $response->assertSessionHas('success');

    Storage::disk('public')->assertMissing($image->path);
});

test('slug is auto-generated from title', function () {
    $admin = User::factory()->admin()->create();
    $this->actingAs($admin);

    $response = $this->post(route('admin.projects.store'), [
        'title' => 'My Awesome Project!',
        'status' => 'published',
    ]);

    $response->assertRedirect();

    $this->assertDatabaseHas('projects', [
        'title' => 'My Awesome Project!',
        'slug' => 'my-awesome-project',
    ]);
});

test('duplicate slugs are handled', function () {
    $admin = User::factory()->admin()->create();
    $this->actingAs($admin);

    $this->post(route('admin.projects.store'), [
        'title' => 'Same Title',
        'status' => 'published',
    ]);

    // Create a project directly with the same slug to test the model hook
    Project::create([
        'title' => 'Same Title 2',
        'slug' => 'same-title',
        'status' => 'published',
    ]);

    $this->assertDatabaseHas('projects', [
        'slug' => 'same-title-1',
    ]);
});
