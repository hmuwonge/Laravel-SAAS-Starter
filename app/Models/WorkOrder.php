<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Concerns\HasUuids;
use Illuminate\Database\Eloquent\Relations\BelongsTo;
use Illuminate\Database\Eloquent\Relations\HasMany;

class WorkOrder extends BaseModel
{
    use HasUuids;

    protected $table = 'work_orders';

    protected $fillable = [
        'workspace_id',
        'work_order_no',
        'customer_id',
        'vehicle_id',
        'technician_id',
        'status',
        'priority',
        'description',
        'notes',
        'inspections',
        'subtotal',
        'tax_amount',
        'total',
        'due_date',
        'started_at',
        'completed_at',
    ];

    protected $casts = [
        'subtotal' => 'decimal:2',
        'tax_amount' => 'decimal:2',
        'total' => 'decimal:2',
        'due_date' => 'date',
        'started_at' => 'datetime',
        'completed_at' => 'datetime',
        'inspections' => 'array',
    ];

    public function workspace(): BelongsTo
    {
        return $this->belongsTo(Workspace::class);
    }

    public function customer(): BelongsTo
    {
        return $this->belongsTo(Customer::class);
    }

    public function vehicle(): BelongsTo
    {
        return $this->belongsTo(Vehicle::class);
    }

    public function technician(): BelongsTo
    {
        return $this->belongsTo(User::class, 'technician_id');
    }

    public function services(): HasMany
    {
        return $this->hasMany(WorkOrderService::class, 'work_order_id');
    }

    public function parts(): HasMany
    {
        return $this->hasMany(WorkOrderPart::class, 'work_order_id');
    }

    public function inspections(): HasMany
    {
        return $this->hasMany(WorkOrderInspection::class, 'work_order_id');
    }

    public function assignmentHistory(): HasMany
    {
        return $this->hasMany(WorkOrderAssignmentHistory::class, 'work_order_id');
    }
}
