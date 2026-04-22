<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Concerns\HasUuids;
use Illuminate\Database\Eloquent\Relations\BelongsTo;

class ItemVariant extends BaseModel
{
    use HasUuids;
    protected $table = 'item_variants';
    protected $fillable = ['workspace_id', 'item_id', 'name', 'sku', 'item_code', 'barcode', 'attributes', 'price', 'cost', 'selling_price', 'cost_price', 'is_active'];
    protected $casts = ['attributes' => 'array', 'price' => 'decimal:2', 'cost' => 'decimal:2', 'selling_price' => 'decimal:2', 'cost_price' => 'decimal:2', 'is_active' => 'boolean'];
    public function workspace(): BelongsTo { return $this->belongsTo(Workspace::class); }
    public function item(): BelongsTo { return $this->belongsTo(Item::class); }
}
