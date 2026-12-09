<?php

namespace App\Models;

use Database\Factories\MessageReplyFactory;
use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Relations\BelongsTo;
use Illuminate\Support\Carbon;

/**
 * @property int $id
 * @property int|null $message_id
 * @property int|null $user_id
 * @property string|null $recipient_name
 * @property string $recipient_email
 * @property string $subject
 * @property string $body
 * @property Carbon $created_at
 * @property Carbon $updated_at
 */
class MessageReply extends Model
{
    /** @use HasFactory<MessageReplyFactory> */
    use HasFactory;

    protected $fillable = [
        'message_id',
        'user_id',
        'recipient_name',
        'recipient_email',
        'subject',
        'body',
    ];

    /**
     * @return BelongsTo<Message, $this>
     */
    public function message(): BelongsTo
    {
        return $this->belongsTo(Message::class);
    }

    /**
     * @return BelongsTo<User, $this>
     */
    public function sender(): BelongsTo
    {
        return $this->belongsTo(User::class, 'user_id');
    }
}
