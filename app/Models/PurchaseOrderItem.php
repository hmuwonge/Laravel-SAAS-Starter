<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Concerns\HasUuids;
use Illuminate\Database\Eloquent\Relations\BelongsTo;

class PurchaseOrderItem extends BaseModel
{
    use HasUuids;

    protected $table = 'purchase_order_items';

    protected $fillable = [
        'workspace_id', 'purchase_order_id', 'item_id', 'item_name', 'quantity',
        'unit_price', 'discount', 'tax_amount', 'total', 'received_quantity',
    ];

    protected $casts = [
        'quantity' => 'decimal:3',
        'received_quantity' => 'decimal:3',
        'unit_price' => 'decimal:2',
        'discount' => 'decimal:2',
        'tax_amount' => 'decimal:2',
        'total' => 'decimal:2',
    ];

    public function workspace(): BelongsTo { return $this->belongsTo(Workspace::class); }
    public function purchaseOrder(): BelongsTo { return $this->belongsTo(PurchaseOrder::class); }
    public function item(): BelongsTo { return $this->belongsTo(Item::class); }
}
