<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Concerns\HasUuids;
use Illuminate\Database\Eloquent\Relations\BelongsTo;

class PurchaseRequisitionItem extends BaseModel
{
    use HasUuids;

    protected $table = 'purchase_requisition_items';

    protected $fillable = [
        'workspace_id', 'requisition_id', 'item_id', 'item_name', 'quantity',
        'unit_price', 'estimated_cost', 'notes',
    ];

    protected $casts = [
        'quantity' => 'decimal:3',
        'unit_price' => 'decimal:2',
        'estimated_cost' => 'decimal:2',
    ];

    public function workspace(): BelongsTo { return $this->belongsTo(Workspace::class); }
    public function requisition(): BelongsTo { return $this->belongsTo(PurchaseRequisition::class); }
    public function item(): BelongsTo { return $this->belongsTo(Item::class); }
}
