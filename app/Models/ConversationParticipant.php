<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Concerns\HasUuids;
use Illuminate\Database\Eloquent\Relations\BelongsTo;
use Illuminate\Database\Eloquent\Relations\HasMany;

class ConversationParticipant extends BaseModel
{
    use HasUuids;

    protected $table = 'conversation_participants';

    protected $fillable = [
        'conversation_id',
        'account_id',
        'role',
        'last_read_at',
        'unread_count',
        'is_active',
    ];

    protected $casts = [
        'last_read_at' => 'datetime',
        'is_active' => 'boolean',
    ];

    public function conversation(): BelongsTo
    {
        return $this->belongsTo(Conversation::class);
    }

    public function account(): BelongsTo
    {
        return $this->belongsTo(Account::class);
    }

    public function messages(): HasMany
    {
        return $this->hasMany(Message::class, 'recipient_id', 'account_id');
    }
}
