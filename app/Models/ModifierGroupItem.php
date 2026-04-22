<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Concerns\HasUuids;
use Illuminate\Database\Eloquent\Relations\BelongsTo;

class ModifierGroupItem extends BaseModel
{
    use HasUuids;

    protected $table = 'modifier_group_items';

    protected $fillable = [
        'modifier_group_id', 'item_id',
    ];

    public function modifierGroup(): BelongsTo { return $this->belongsTo(ModifierGroup::class, 'modifier_group_id'); }
    public function item(): BelongsTo { return $this->belongsTo(Item::class); }
}
