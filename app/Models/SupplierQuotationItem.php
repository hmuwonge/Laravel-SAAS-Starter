<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Concerns\HasUuids;
use Illuminate\Database\Eloquent\Relations\BelongsTo;

class SupplierQuotationItem extends BaseModel
{
    use HasUuids;

    protected $table = 'supplier_quotation_items';

    protected $fillable = [
        'workspace_id', 'quotation_id', 'item_id', 'item_name', 'quantity',
        'unit_price', 'tax', 'tax_rate', 'tax_amount', 'tax_template_id',
        'tax_breakdown', 'total', 'delivery_days', 'notes',
    ];

    protected $casts = [
        'quantity' => 'decimal:3',
        'unit_price' => 'decimal:2',
        'tax' => 'decimal:2',
        'tax_rate' => 'decimal:2',
        'tax_amount' => 'decimal:2',
        'total' => 'decimal:2',
        'tax_breakdown' => 'array',
    ];

    public function workspace(): BelongsTo { return $this->belongsTo(Workspace::class); }
    public function quotation(): BelongsTo { return $this->belongsTo(SupplierQuotation::class); }
    public function item(): BelongsTo { return $this->belongsTo(Item::class); }
    public function taxTemplate(): BelongsTo { return $this->belongsTo(TaxTemplate::class, 'tax_template_id'); }
}
