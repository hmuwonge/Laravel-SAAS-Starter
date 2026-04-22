<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Concerns\HasUuids;
use Illuminate\Database\Eloquent\Relations\BelongsTo;

class StockTakeItem extends BaseModel
{
    use HasUuids;
    protected $table = 'stock_take_items';
    protected $fillable = ['workspace_id', 'stock_take_id', 'item_id', 'expected_quantity', 'counted_quantity', 'variance', 'counted_by'];
    protected $casts = [
        'expected_quantity' => 'decimal:3',
        'counted_quantity' => 'decimal:3',
        'variance' => 'decimal:3'
    ];
    public function workspace(): BelongsTo { return $this->belongsTo(Workspace::class); }
    public function stockTake(): BelongsTo { return $this->belongsTo(StockTake::class, 'stock_take_id'); }
}
