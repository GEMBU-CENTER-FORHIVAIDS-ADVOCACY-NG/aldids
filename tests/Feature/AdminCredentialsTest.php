<?php

use App\Models\Certification;
use App\Models\Education;
use App\Models\User;

beforeEach(function () {
    $this->actingAs(User::factory()->admin()->create());
});

function credentialPayload(string $title): array
{
    return [
        'institution' => 'Example Institute',
        'title' => $title,
        'description' => 'A sample credential.',
        'start_date' => '2020-01-01',
        'end_date' => '2022-01-01',
        'credential_url' => 'https://example.com/credential',
        'sort_order' => 1,
    ];
}

test('admin can manage educations', function () {
    $this->get(route('admin.educations.index'))->assertOk();

    $this->post(route('admin.educations.store'), credentialPayload('BSc Computer Science'))
        ->assertRedirect(route('admin.educations.index'))
        ->assertSessionHas('success');

    $education = Education::where('title', 'BSc Computer Science')->firstOrFail();
    $this->assertDatabaseHas('educations', ['id' => $education->id]);

    $this->get(route('admin.educations.edit', $education))->assertOk();

    $this->put(route('admin.educations.update', $education), credentialPayload('MSc Software Engineering'))
        ->assertRedirect(route('admin.educations.index'))
        ->assertSessionHas('success');

    expect($education->refresh()->title)->toBe('MSc Software Engineering');

    $this->delete(route('admin.educations.destroy', $education))
        ->assertRedirect(route('admin.educations.index'))
        ->assertSessionHas('success');

    $this->assertDatabaseMissing('educations', ['id' => $education->id]);
});

test('admin can manage certifications', function () {
    $this->get(route('admin.certifications.index'))->assertOk();

    $this->post(route('admin.certifications.store'), credentialPayload('Laravel Certified'))
        ->assertRedirect(route('admin.certifications.index'))
        ->assertSessionHas('success');

    $certification = Certification::where('title', 'Laravel Certified')->firstOrFail();
    $this->assertDatabaseHas('certifications', ['id' => $certification->id]);

    $this->get(route('admin.certifications.edit', $certification))->assertOk();

    $this->put(route('admin.certifications.update', $certification), credentialPayload('Advanced Laravel Certified'))
        ->assertRedirect(route('admin.certifications.index'))
        ->assertSessionHas('success');

    expect($certification->refresh()->title)->toBe('Advanced Laravel Certified');

    $this->delete(route('admin.certifications.destroy', $certification))
        ->assertRedirect(route('admin.certifications.index'))
        ->assertSessionHas('success');

    $this->assertDatabaseMissing('certifications', ['id' => $certification->id]);
});

test('credential creation validates required fields', function (string $route) {
    $this->post(route($route), [])->assertSessionHasErrors(['institution', 'title', 'start_date']);
})->with([
    'admin.educations.store',
    'admin.certifications.store',
]);
