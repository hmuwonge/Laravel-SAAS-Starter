<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Concerns\HasUuids;
use Illuminate\Database\Eloquent\Relations\BelongsTo;

class Message extends BaseModel
{
    use HasUuids;

    protected $table = 'messages';

    protected $fillable = [
        'conversation_id', 'sender_id', 'recipient_id',
        'body', 'is_read', 'read_at',
    ];

    protected $casts = [
        'is_read' => 'boolean',
        'read_at' => 'datetime',
    ];

    public function conversation(): BelongsTo { return $this->belongsTo(Conversation::class); }
    public function sender(): BelongsTo { return $this->belongsTo(Account::class, 'sender_id'); }
    public function recipient(): BelongsTo { return $this->belongsTo(Account::class, 'recipient_id'); }
}
