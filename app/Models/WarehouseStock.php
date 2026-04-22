<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Concerns\HasUuids;
use Illuminate\Database\Eloquent\Relations\BelongsTo;

class WarehouseStock extends BaseModel
{
    use HasUuids;

    protected $table = 'warehouse_stock';

    protected $fillable = [
        'workspace_id', 'warehouse_id', 'item_id',
        'current_stock', 'reserved_stock', 'min_stock',
        'reorder_qty', 'bin_location'
    ];

    protected $casts = [
        'current_stock' => 'decimal:3',
        'reserved_stock' => 'decimal:3',
        'min_stock' => 'decimal:3',
        'reorder_qty' => 'decimal:3',
    ];

    public function workspace(): BelongsTo
    {
        return $this->belongsTo(Workspace::class);
    }

    public function warehouse(): BelongsTo
    {
        return $this->belongsTo(Warehouse::class);
    }

    public function item(): BelongsTo
    {
        return $this->belongsTo(Item::class);
    }
}
