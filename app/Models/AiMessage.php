<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Concerns\HasUuids;
use Illuminate\Database\Eloquent\Relations\BelongsTo;

class AiMessage extends BaseModel
{
    use HasUuids, \App\Traits\;

    protected $table = 'ai_messages';

    protected $fillable = [
        'workspace_id',
        'conversation_id',
        'user_id',
        'role',
        'content',
        'tools_used',
        'metadata',
    ];

    protected $casts = [
        'tools_used' => 'array',
        'metadata' => 'array',
    ];

    public function workspace(): BelongsTo
    {
        return $this->belongsTo(Workspace::class);
    }

    public function conversation(): BelongsTo
    {
        return $this->belongsTo(AiConversation::class, 'conversation_id');
    }

    public function user(): BelongsTo
    {
        return $this->belongsTo(User::class);
    }
}
