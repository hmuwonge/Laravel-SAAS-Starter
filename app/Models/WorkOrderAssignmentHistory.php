<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Concerns\HasUuids;
use Illuminate\Database\Eloquent\Relations\BelongsTo;

class WorkOrderAssignmentHistory extends BaseModel
{
    use HasUuids;

    protected $table = 'work_order_assignment_history';

    protected $fillable = [
        'workspace_id', 'work_order_id', 'assigned_from', 'assigned_to', 'assigned_at', 'notes',
    ];

    protected $casts = [
        'assigned_at' => 'datetime',
    ];

    public function workspace(): BelongsTo { return $this->belongsTo(Workspace::class); }
    public function workOrder(): BelongsTo { return $this->belongsTo(WorkOrder::class); }
    public function assignedFrom(): BelongsTo { return $this->belongsTo(User::class, 'assigned_from'); }
    public function assignedTo(): BelongsTo { return $this->belongsTo(User::class, 'assigned_to'); }
}
