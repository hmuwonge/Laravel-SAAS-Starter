<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Concerns\HasUuids;
use Illuminate\Database\Eloquent\Relations\BelongsTo;
use Illuminate\Database\Eloquent\Relations\HasMany;

class Conversation extends BaseModel
{
    use HasUuids;

    protected $table = 'conversations';

    protected $fillable = [
        'subject', 'account_id', 'assigned_admin_id',
        'status', 'priority', 'unread_count', 'last_message_at',
        'type', // 'direct' or 'group'
        'name', // group name
        'description',
        'avatar_color',
    ];

    protected $casts = [
        'last_message_at' => 'datetime',
    ];

    public function account(): BelongsTo { return $this->belongsTo(Account::class); }
    public function assignedAdmin(): BelongsTo { return $this->belongsTo(Account::class, 'assigned_admin_id'); }
    public function messages(): HasMany { return $this->hasMany(Message::class); }
    public function participants(): HasMany { return $this->hasMany(ConversationParticipant::class); }
}
