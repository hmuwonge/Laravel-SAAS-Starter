<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Concerns\HasUuids;
use Illuminate\Database\Eloquent\Relations\BelongsTo;

class ItemSupplierCost extends BaseModel
{
    use HasUuids;

    protected $table = 'item_supplier_costs';

    protected $fillable = [
        'workspace_id', 'item_id', 'supplier_id', 'supplier_item_code', 'supplier_item_name',
        'cost', 'min_order_qty', 'lead_time_days', 'last_purchase_date',
        'is_preferred', 'created_at', 'updated_at',
    ];

    protected $casts = [
        'cost' => 'decimal:2',
        'min_order_qty' => 'decimal:3',
        'last_purchase_date' => 'date',
        'is_preferred' => 'boolean',
    ];

    public function workspace(): BelongsTo { return $this->belongsTo(Workspace::class); }
    public function item(): BelongsTo { return $this->belongsTo(Item::class); }
    public function supplier(): BelongsTo { return $this->belongsTo(Supplier::class); }
}
