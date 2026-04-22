<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Concerns\HasUuids;
use Illuminate\Database\Eloquent\Relations\BelongsTo;

class NotificationTemplate extends BaseModel
{
    use HasUuids, \App\Traits\;

    protected $table = 'notification_templates';

    protected $fillable = [
        'workspace_id',
        'name',
        'type',
        'subject',
        'body',
        'variables',
        'enabled',
    ];

    protected $casts = [
        'variables' => 'array',
        'enabled' => 'boolean',
    ];

    public function workspace(): BelongsTo
    {
        return $this->belongsTo(Workspace::class);
    }

    public function logs()
    {
        return $this->hasMany(NotificationLog::class, 'template_id');
    }
}
