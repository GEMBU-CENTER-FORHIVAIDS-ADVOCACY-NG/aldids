<?php

use App\Models\Project;
use App\Models\Skill;
use App\Models\User;

test('admin can view skills list', function () {
    $admin = User::factory()->admin()->create();
    $this->actingAs($admin);

    Skill::factory()->count(5)->create();

    $response = $this->get(route('admin.skills.index'));

    $response->assertOk();
});

test('admin can create a skill', function () {
    $admin = User::factory()->admin()->create();
    $this->actingAs($admin);

    $response = $this->post(route('admin.skills.store'), [
        'name' => 'Laravel',
        'category' => 'Backend',
        'proficiency' => 90,
        'is_visible' => true,
    ]);

    $response->assertRedirect(route('admin.skills.index'));
    $response->assertSessionHas('success');

    $this->assertDatabaseHas('skills', [
        'name' => 'Laravel',
        'category' => 'Backend',
        'proficiency' => 90,
        'is_visible' => true,
    ]);
});

test('skill creation validates required fields', function () {
    $admin = User::factory()->admin()->create();
    $this->actingAs($admin);

    $response = $this->post(route('admin.skills.store'), []);

    $response->assertSessionHasErrors(['name']);
});

test('admin can update a skill', function () {
    $admin = User::factory()->admin()->create();
    $this->actingAs($admin);

    $skill = Skill::factory()->create();

    $response = $this->put(route('admin.skills.update', $skill), [
        'name' => 'Updated Skill',
        'category' => 'Frontend',
        'proficiency' => 95,
    ]);

    $response->assertRedirect();
    $response->assertSessionHas('success');

    $skill->refresh();
    expect($skill->name)->toBe('Updated Skill');
    expect($skill->category)->toBe('Frontend');
});

test('admin can delete a skill', function () {
    $admin = User::factory()->admin()->create();
    $this->actingAs($admin);

    $skill = Skill::factory()->create();

    $response = $this->delete(route('admin.skills.destroy', $skill));

    $response->assertRedirect(route('admin.skills.index'));
    $response->assertSessionHas('success');

    $this->assertDatabaseMissing('skills', ['id' => $skill->id]);
});

test('cannot delete skill attached to projects', function () {
    $admin = User::factory()->admin()->create();
    $this->actingAs($admin);

    $skill = Skill::factory()->create();
    $project = Project::factory()->create();
    $project->skills()->attach($skill);

    $response = $this->delete(route('admin.skills.destroy', $skill));

    $response->assertRedirect();
    $response->assertSessionHas('error');

    // Skill should still exist
    expect(Skill::find($skill->id))->not->toBeNull();
});
