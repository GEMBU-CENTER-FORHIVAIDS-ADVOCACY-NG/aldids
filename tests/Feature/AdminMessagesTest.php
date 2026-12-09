<?php

use App\Mail\AdminMessageSent;
use App\Models\Message;
use App\Models\MessageReply;
use App\Models\User;
use Illuminate\Support\Facades\Mail;
use Inertia\Testing\AssertableInertia as Assert;

test('admin can view messages list', function () {
    $admin = User::factory()->admin()->create();
    $this->actingAs($admin);

    Message::factory()->count(5)->create();

    $response = $this->get(route('admin.messages.index'));

    $response->assertOk()->assertInertia(fn (Assert $page) => $page
        ->component('admin/messages/index')
        ->has('messages.data', 5)
        ->where('messages.last_page', 1)
        ->has('sentMessages', 0)
        ->missing('messages.meta'));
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

test('admin can reply to a message from the inbox', function () {
    Mail::fake();

    $admin = User::factory()->admin()->create();
    $this->actingAs($admin);

    $message = Message::factory()->create([
        'name' => 'Jane Doe',
        'email' => 'jane@example.com',
        'subject' => 'Question',
    ]);

    $response = $this->post(route('admin.messages.reply', $message), [
        'subject' => 'Re: Question',
        'body' => 'Here is my answer.',
    ]);

    $response->assertRedirect();
    $response->assertSessionHas('success');

    $this->assertDatabaseHas('message_replies', [
        'message_id' => $message->id,
        'user_id' => $admin->id,
        'recipient_name' => 'Jane Doe',
        'recipient_email' => 'jane@example.com',
        'subject' => 'Re: Question',
        'body' => 'Here is my answer.',
    ]);

    Mail::assertSent(AdminMessageSent::class, function (AdminMessageSent $mail) {
        return $mail->recipientEmail === 'jane@example.com'
            && $mail->subjectLine === 'Re: Question'
            && $mail->bodyText === 'Here is my answer.';
    });
});

test('admin can compose a message to any email address', function () {
    Mail::fake();

    $admin = User::factory()->admin()->create();
    $this->actingAs($admin);

    $response = $this->post(route('admin.messages.compose'), [
        'recipient_name' => 'John Smith',
        'recipient_email' => 'john@example.com',
        'subject' => 'Hello',
        'body' => 'Thanks for following up.',
    ]);

    $response->assertRedirect();
    $response->assertSessionHas('success');

    $this->assertDatabaseHas('message_replies', [
        'message_id' => null,
        'user_id' => $admin->id,
        'recipient_name' => 'John Smith',
        'recipient_email' => 'john@example.com',
        'subject' => 'Hello',
        'body' => 'Thanks for following up.',
    ]);

    Mail::assertSent(AdminMessageSent::class, function (AdminMessageSent $mail) {
        return $mail->recipientEmail === 'john@example.com'
            && $mail->recipientName === 'John Smith'
            && $mail->subjectLine === 'Hello';
    });
});

test('compose validates recipient and message fields', function () {
    Mail::fake();

    $this->actingAs(User::factory()->admin()->create());

    $response = $this->post(route('admin.messages.compose'), [
        'recipient_email' => 'not-an-email',
        'subject' => '',
        'body' => '',
    ]);

    $response->assertSessionHasErrors(['recipient_email', 'subject', 'body']);

    expect(MessageReply::count())->toBe(0);

    Mail::assertNothingSent();
});

test('message detail includes saved replies', function () {
    $admin = User::factory()->admin()->create();
    $this->actingAs($admin);

    $message = Message::factory()->create();
    $reply = MessageReply::factory()->create([
        'message_id' => $message->id,
        'user_id' => $admin->id,
        'subject' => 'Re: Saved reply',
        'body' => 'This was sent from the admin panel.',
    ]);

    $this->get(route('admin.messages.show', $message))
        ->assertOk()
        ->assertInertia(fn (Assert $page) => $page
            ->component('admin/messages/show')
            ->where('replies.0.id', $reply->id)
            ->where('replies.0.subject', 'Re: Saved reply')
            ->where('replies.0.body', 'This was sent from the admin panel.'));
});

test('non admin cannot compose messages', function () {
    $this->actingAs(User::factory()->create());

    $this->post(route('admin.messages.compose'), [
        'recipient_email' => 'john@example.com',
        'subject' => 'Hello',
        'body' => 'Not allowed.',
    ])->assertForbidden();
});
