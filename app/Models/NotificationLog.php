<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Concerns\HasUuids;
use Illuminate\Database\Eloquent\Relations\BelongsTo;

class NotificationLog extends BaseModel
{
    use HasUuids, \App\Traits\;

    protected $table = 'notification_logs';

    protected $fillable = [
        'workspace_id',
        'template_id',
        'recipient',
        'status',
        'sent_at',
        'error_message',
    ];

    protected $casts = [
        'sent_at' => 'datetime',
    ];

    public function workspace(): BelongsTo
    {
        return $this->belongsTo(Workspace::class);
    }

    public function template(): BelongsTo
    {
        return $this->belongsTo(NotificationTemplate::class, 'template_id');
    }

    public function usages()
    {
        return $this->hasMany(NotificationUsage::class, 'notification_id');
    }
}
