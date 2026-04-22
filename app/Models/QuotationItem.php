<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Concerns\HasUuids;
use Illuminate\Database\Eloquent\Relations\BelongsTo;

class QuotationItem extends BaseModel
{
    use HasUuids;

    protected $table = 'quotation_items';

    protected $fillable = [
        'workspace_id', 'quotation_id', 'item_id', 'item_name', 'quantity',
        'unit_price', 'tax_rate', 'tax_amount', 'total',
    ];

    protected $casts = [
        'quantity' => 'decimal:3',
        'unit_price' => 'decimal:2',
        'tax_rate' => 'decimal:2',
        'tax_amount' => 'decimal:2',
        'total' => 'decimal:2',
    ];

    public function workspace(): BelongsTo { return $this->belongsTo(Workspace::class); }
    public function quotation(): BelongsTo { return $this->belongsTo(Quotation::class); }
    public function item(): BelongsTo { return $this->belongsTo(Item::class); }
}
