<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Concerns\HasUuids;
use Illuminate\Database\Eloquent\Relations\BelongsTo;

class NotificationUsage extends BaseModel
{
    use HasUuids, \App\Traits\;

    protected $table = 'notification_usages';

    protected $fillable = [
        'workspace_id',
        'notification_id',
        'entity_type',
        'entity_id',
    ];

    public function workspace(): BelongsTo
    {
        return $this->belongsTo(Workspace::class);
    }

    public function notification(): BelongsTo
    {
        return $this->belongsTo(NotificationLog::class, 'notification_id');
    }

    public function entity()
    {
        $type = $this->entity_type;

        if ($type === 'sale') {
            return $this->belongsTo(Sale::class, 'entity_id');
        }

        if ($type === 'purchase') {
            return $this->belongsTo(Purchase::class, 'entity_id');
        }

        if ($type === 'customer') {
            return $this->belongsTo(Customer::class, 'entity_id');
        }

        return null;
    }
}
