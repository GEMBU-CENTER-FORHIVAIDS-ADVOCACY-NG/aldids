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

    $image = $project->images()->latest('id')->first();
    expect($image->path)->toEndWith('.webp');
    Storage::disk('public')->assertExists($image->path);
});

test('uploaded images are resized and converted to webp', function () {
    Storage::fake('public');

    $admin = User::factory()->admin()->create();
    $this->actingAs($admin);

    $project = Project::factory()->create();

    // Larger than the 1600px standard display width: must be downscaled.
    $large = UploadedFile::fake()->image('large.jpg', 2400, 1800);

    $this->post(route('admin.projects.thumbnail.store', $project), [
        'thumbnail' => $large,
    ])->assertRedirect()->assertSessionHas('success');

    $project->refresh();
    expect($project->thumbnail)->toEndWith('.webp');
    Storage::disk('public')->assertExists($project->thumbnail);

    $info = getimagesizefromstring(Storage::disk('public')->get($project->thumbnail));
    expect($info['mime'])->toBe('image/webp')
        ->and($info[0])->toBe(1600)
        ->and($info[1])->toBe(1200);

    // Smaller than the standard width: converted, but never upscaled.
    $small = UploadedFile::fake()->image('small.jpg', 400, 300);

    $this->post(route('admin.projects.thumbnail.store', $project), [
        'thumbnail' => $small,
    ])->assertRedirect()->assertSessionHas('success');

    $project->refresh();
    $info = getimagesizefromstring(Storage::disk('public')->get($project->thumbnail));
    expect($info['mime'])->toBe('image/webp')
        ->and($info[0])->toBe(400)
        ->and($info[1])->toBe(300);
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

test('admin can create a project with a main thumbnail image', function () {
    Storage::fake('public');

    $admin = User::factory()->admin()->create();
    $this->actingAs($admin);

    $file = UploadedFile::fake()->image('cover.jpg', 1200, 800);

    $response = $this->post(route('admin.projects.store'), [
        'title' => 'Project With Cover',
        'status' => 'published',
        'thumbnail' => $file,
    ]);

    $response->assertRedirect(route('admin.projects.index'));

    $project = Project::where('title', 'Project With Cover')->first();
    expect($project->thumbnail)->toStartWith('projects/')
        ->and($project->thumbnail_url)->not->toBeNull();

    Storage::disk('public')->assertExists($project->thumbnail);
});

test('admin can update a project thumbnail via the update form', function () {
    Storage::fake('public');

    $admin = User::factory()->admin()->create();
    $this->actingAs($admin);

    $project = Project::factory()->create([
        'thumbnail' => 'projects/old-cover.jpg',
    ]);
    Storage::disk('public')->put('projects/old-cover.jpg', 'dummy content');

    $file = UploadedFile::fake()->image('new-cover.jpg', 1200, 800);

    $response = $this->put(route('admin.projects.update', $project), [
        'title' => $project->title,
        'status' => 'published',
        'thumbnail' => $file,
    ]);

    $response->assertRedirect();

    $project->refresh();
    expect($project->thumbnail)->not->toBe('projects/old-cover.jpg')
        ->and($project->thumbnail)->toStartWith('projects/');

    Storage::disk('public')->assertExists($project->thumbnail);
    Storage::disk('public')->assertMissing('projects/old-cover.jpg');
});

test('admin can set and replace the main thumbnail image', function () {
    Storage::fake('public');

    $admin = User::factory()->admin()->create();
    $this->actingAs($admin);

    $project = Project::factory()->create();

    $file = UploadedFile::fake()->image('cover.jpg', 1200, 800);

    $response = $this->post(route('admin.projects.thumbnail.store', $project), [
        'thumbnail' => $file,
    ]);

    $response->assertRedirect();
    $response->assertSessionHas('success');

    $project->refresh();
    $firstThumbnail = $project->thumbnail;
    expect($firstThumbnail)->toStartWith('projects/');
    Storage::disk('public')->assertExists($firstThumbnail);

    $replacement = UploadedFile::fake()->image('cover-2.jpg', 1200, 800);

    $this->post(route('admin.projects.thumbnail.store', $project), [
        'thumbnail' => $replacement,
    ])->assertRedirect();

    $project->refresh();
    expect($project->thumbnail)->not->toBe($firstThumbnail);
    Storage::disk('public')->assertExists($project->thumbnail);
    Storage::disk('public')->assertMissing($firstThumbnail);
});

test('admin can promote a gallery image to the main thumbnail', function () {
    Storage::fake('public');

    $admin = User::factory()->admin()->create();
    $this->actingAs($admin);

    $project = Project::factory()->create();
    $image = $project->images()->create([
        'path' => 'projects/gallery-shot.jpg',
        'caption' => 'Screenshot',
        'sort_order' => 1,
    ]);
    Storage::disk('public')->put($image->path, 'dummy content');

    $response = $this->post(route('admin.projects.thumbnail.store', $project), [
        'image_id' => $image->id,
    ]);

    $response->assertRedirect();
    $response->assertSessionHas('success');

    expect($project->refresh()->thumbnail)->toBe('projects/gallery-shot.jpg');
    Storage::disk('public')->assertExists('projects/gallery-shot.jpg');
});

test('admin cannot promote a gallery image from another project', function () {
    Storage::fake('public');

    $admin = User::factory()->admin()->create();
    $this->actingAs($admin);

    $project = Project::factory()->create();
    $otherImage = Project::factory()->create()->images()->create([
        'path' => 'projects/other.jpg',
        'sort_order' => 1,
    ]);

    $response = $this->post(route('admin.projects.thumbnail.store', $project), [
        'image_id' => $otherImage->id,
    ]);

    $response->assertSessionHasErrors(['image_id']);
    expect($project->refresh()->thumbnail)->toBeNull();
});

test('admin can remove the main thumbnail image', function () {
    Storage::fake('public');

    $admin = User::factory()->admin()->create();
    $this->actingAs($admin);

    $project = Project::factory()->create([
        'thumbnail' => 'projects/cover.jpg',
    ]);
    Storage::disk('public')->put('projects/cover.jpg', 'dummy content');

    $response = $this->delete(route('admin.projects.thumbnail.destroy', $project));

    $response->assertRedirect();
    $response->assertSessionHas('success');

    expect($project->refresh()->thumbnail)->toBeNull();
    Storage::disk('public')->assertMissing('projects/cover.jpg');
});

test('removing a promoted thumbnail keeps the gallery file', function () {
    Storage::fake('public');

    $admin = User::factory()->admin()->create();
    $this->actingAs($admin);

    $project = Project::factory()->create();
    $image = $project->images()->create([
        'path' => 'projects/shared.jpg',
        'sort_order' => 1,
    ]);
    $project->update(['thumbnail' => $image->path]);
    Storage::disk('public')->put($image->path, 'dummy content');

    $this->delete(route('admin.projects.thumbnail.destroy', $project))
        ->assertRedirect();

    expect($project->refresh()->thumbnail)->toBeNull();
    Storage::disk('public')->assertExists('projects/shared.jpg');
});

test('thumbnail upload validates image files', function () {
    $admin = User::factory()->admin()->create();
    $this->actingAs($admin);

    $project = Project::factory()->create();

    $response = $this->post(route('admin.projects.thumbnail.store', $project), [
        'thumbnail' => UploadedFile::fake()->create('document.txt', 10, 'text/plain'),
    ]);

    $response->assertSessionHasErrors(['thumbnail']);
});

test('creating a project with an unsaveable thumbnail fails gracefully instead of 500', function () {
    Storage::fake('public');

    // Block the target directory with a regular file so storing the
    // uploaded thumbnail fails (simulates broken storage permissions
    // on the server).
    Storage::disk('public')->put('projects', 'blocking file');

    $admin = User::factory()->admin()->create();
    $this->actingAs($admin);

    $response = $this->post(route('admin.projects.store'), [
        'title' => 'Unsaveable Cover',
        'status' => 'published',
        'thumbnail' => UploadedFile::fake()->image('cover.jpg', 1200, 800),
    ]);

    $response->assertRedirect();
    $response->assertSessionHas('error');
    $this->assertDatabaseMissing('projects', ['title' => 'Unsaveable Cover']);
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
