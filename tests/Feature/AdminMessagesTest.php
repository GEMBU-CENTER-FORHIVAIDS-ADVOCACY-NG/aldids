<?php

use App\Models\Message;
use App\Models\User;

test('admin can view messages list', function () {
    $admin = User::factory()->admin()->create();
    $this->actingAs($admin);

    Message::factory()->count(5)->create();

    $response = $this->get(route('admin.messages.index'));

    $response->assertOk();
});

test('admin can search messages', function () {
    $admin = User::factory()->admin()->create();
    $this->actingAs($admin);

    Message::factory()->create(['name' => 'John Doe', 'email' => 'john@example.com']);
    Message::factory()->create(['name' => 'Jane Smith', 'email' => 'jane@example.com']);

    $response = $this->get(route('admin.messages.index', ['search' => 'John']));

    $response->assertOk();
});

test('admin can filter unread messages', function () {
    $admin = User::factory()->admin()->create();
    $this->actingAs($admin);

    Message::factory()->create(['read_at' => null]); // unread
    Message::factory()->create(['read_at' => now()]); // read

    $response = $this->get(route('admin.messages.index', ['filter' => 'unread']));

    $response->assertOk();
});

test('admin can filter starred messages', function () {
    $admin = User::factory()->admin()->create();
    $this->actingAs($admin);

    Message::factory()->create(['is_starred' => true]);
    Message::factory()->create(['is_starred' => false]);

    $response = $this->get(route('admin.messages.index', ['filter' => 'starred']));

    $response->assertOk();
});

test('admin can view message detail and it marks as read', function () {
    $admin = User::factory()->admin()->create();
    $this->actingAs($admin);

    $message = Message::factory()->create(['read_at' => null]);

    $response = $this->get(route('admin.messages.show', $message));

    $response->assertOk();

    $message->refresh();
    expect($message->read_at)->not->toBeNull();
});

test('admin can update message status', function () {
    $admin = User::factory()->admin()->create();
    $this->actingAs($admin);

    $message = Message::factory()->create([
        'is_starred' => false,
        'is_spam' => false,
    ]);

    $response = $this->put(route('admin.messages.update', $message), [
        'is_starred' => true,
        'is_spam' => true,
    ]);

    $response->assertRedirect();
    $response->assertSessionHas('success');

    $message->refresh();
    expect($message->is_starred)->toBeTrue();
    expect($message->is_spam)->toBeTrue();
});

test('admin can delete a message', function () {
    $admin = User::factory()->admin()->create();
    $this->actingAs($admin);

    $message = Message::factory()->create();

    $response = $this->delete(route('admin.messages.destroy', $message));

    $response->assertRedirect(route('admin.messages.index'));
    $response->assertSessionHas('success');

    expect(Message::withTrashed()->find($message->id))->not->toBeNull();
});

test('admin can perform bulk actions on messages', function () {
    $admin = User::factory()->admin()->create();
    $this->actingAs($admin);

    $messages = Message::factory()->count(3)->create([
        'read_at' => null,
        'is_starred' => false,
    ]);

    $messageIds = $messages->pluck('id')->toArray();

    $response = $this->post(route('admin.messages.bulk-action'), [
        'message_ids' => $messageIds,
        'action' => 'mark_read',
    ]);

    $response->assertRedirect();
    $response->assertSessionHas('success');

    foreach ($messageIds as $id) {
        $message = Message::find($id);
        expect($message->read_at)->not->toBeNull();
    }
});

test('admin can bulk star messages', function () {
    $admin = User::factory()->admin()->create();
    $this->actingAs($admin);

    $messages = Message::factory()->count(3)->create(['is_starred' => false]);
    $messageIds = $messages->pluck('id')->toArray();

    $response = $this->post(route('admin.messages.bulk-action'), [
        'message_ids' => $messageIds,
        'action' => 'star',
    ]);

    $response->assertRedirect();

    foreach ($messageIds as $id) {
        expect(Message::find($id)->is_starred)->toBeTrue();
    }
});

test('admin can bulk delete messages', function () {
    $admin = User::factory()->admin()->create();
    $this->actingAs($admin);

    $messages = Message::factory()->count(3)->create();
    $messageIds = $messages->pluck('id')->toArray();

    $response = $this->post(route('admin.messages.bulk-action'), [
        'message_ids' => $messageIds,
        'action' => 'delete',
    ]);

    $response->assertRedirect();

    foreach ($messageIds as $id) {
        expect(Message::withTrashed()->find($id))->not->toBeNull();
    }
});

test('bulk action validates message ids', function () {
    $admin = User::factory()->admin()->create();
    $this->actingAs($admin);

    $response = $this->post(route('admin.messages.bulk-action'), [
        'message_ids' => [99999],
        'action' => 'mark_read',
    ]);

    $response->assertSessionHasErrors();
});

test('bulk action validates action type', function () {
    $admin = User::factory()->admin()->create();
    $this->actingAs($admin);

    $message = Message::factory()->create();

    $response = $this->post(route('admin.messages.bulk-action'), [
        'message_ids' => [$message->id],
        'action' => 'invalid-action',
    ]);

    $response->assertSessionHasErrors(['action']);
});
