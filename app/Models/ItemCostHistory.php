<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Concerns\HasUuids;
use Illuminate\Database\Eloquent\Relations\BelongsTo;

class ItemCostHistory extends BaseModel
{
    use HasUuids;

    protected $table = 'item_cost_history';

    protected $fillable = [
        'workspace_id', 'item_id', 'old_cost', 'new_cost', 'change_type',
        'reference_type', 'reference_id', 'changed_by', 'created_at',
    ];

    protected $casts = [
        'old_cost' => 'decimal:2',
        'new_cost' => 'decimal:2',
    ];

    public function workspace(): BelongsTo { return $this->belongsTo(Workspace::class); }
    public function item(): BelongsTo { return $this->belongsTo(Item::class); }
    public function changedBy(): BelongsTo { return $this->belongsTo(User::class, 'changed_by'); }
}
