<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Concerns\HasUuids;
use Illuminate\Database\Eloquent\Relations\BelongsTo;
use Illuminate\Database\Eloquent\Relations\HasMany;

class PurchaseRequisition extends BaseModel
{
    use HasUuids;

    protected $table = 'purchase_requisitions';

    protected $fillable = [
        'workspace_id', 'requisition_no', 'requested_by', 'warehouse_id', 'status',
        'justification', 'notes', 'required_date', 'expected_date', 'converted_to_po_id', 'cancelled_at',
        'cancellation_reason', 'approved_by', 'approved_at', 'created_at', 'updated_at',
    ];

    protected $casts = [
        'required_date' => 'date',
        'expected_date' => 'date',
        'approved_at' => 'datetime',
        'cancelled_at' => 'datetime',
    ];

    public function workspace(): BelongsTo { return $this->belongsTo(Workspace::class); }
    public function requestedBy(): BelongsTo { return $this->belongsTo(User::class, 'requested_by'); }
    public function warehouse(): BelongsTo { return $this->belongsTo(Warehouse::class); }
    public function items(): HasMany { return $this->hasMany(PurchaseRequisitionItem::class); }
}
