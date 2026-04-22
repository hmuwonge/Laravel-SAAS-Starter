<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Concerns\HasUuids;
use Illuminate\Database\Eloquent\Relations\BelongsTo;

class WasteLog extends BaseModel
{
    use HasUuids;
    protected $table = 'waste_log';
    protected $fillable = ['workspace_id', 'item_id', 'quantity', 'unit', 'reason', 'cost_amount', 'recorded_by'];
    protected $casts = ['quantity' => 'decimal:4', 'cost_amount' => 'decimal:2'];
    public function workspace(): BelongsTo { return $this->belongsTo(Workspace::class); }
}
