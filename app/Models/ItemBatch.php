<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Concerns\HasUuids;
use Illuminate\Database\Eloquent\Relations\BelongsTo;

class ItemBatch extends BaseModel
{
    use HasUuids;
    protected $table = 'item_batches';
    protected $fillable = ['workspace_id', 'item_id', 'batch_number', 'warehouse_id', 'manufacturing_date', 'expiry_date', 'initial_quantity', 'current_quantity'];
    protected $casts = [
        'manufacturing_date' => 'date',
        'expiry_date' => 'date',
        'initial_quantity' => 'decimal:3',
        'current_quantity' => 'decimal:3'
    ];
    public function workspace(): BelongsTo { return $this->belongsTo(Workspace::class); }
    public function item(): BelongsTo { return $this->belongsTo(Item::class); }
}
