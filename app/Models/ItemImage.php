<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Concerns\HasUuids;
use Illuminate\Database\Eloquent\Relations\BelongsTo;

class ItemImage extends BaseModel
{
    use HasUuids;
    protected $table = 'item_images';
    protected $fillable = ['workspace_id', 'item_id', 'url', 'filename', 'is_primary', 'sort_order'];
    protected $casts = ['is_primary' => 'boolean', 'sort_order' => 'integer'];
    public function workspace(): BelongsTo { return $this->belongsTo(Workspace::class); }
    public function item(): BelongsTo { return $this->belongsTo(Item::class); }
}
