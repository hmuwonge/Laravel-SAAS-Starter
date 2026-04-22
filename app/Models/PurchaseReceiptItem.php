<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Concerns\HasUuids;
use Illuminate\Database\Eloquent\Relations\BelongsTo;

class PurchaseReceiptItem extends BaseModel
{
    use HasUuids;

    protected $table = 'purchase_receipt_items';

    protected $fillable = [
        'workspace_id', 'receipt_id', 'purchase_order_item_id', 'item_id',
        'item_name', 'quantity', 'accepted_quantity', 'rejected_quantity',
        'notes',
    ];

    protected $casts = [
        'quantity' => 'decimal:3',
        'accepted_quantity' => 'decimal:3',
        'rejected_quantity' => 'decimal:3',
    ];

    public function workspace(): BelongsTo { return $this->belongsTo(Workspace::class); }
    public function receipt(): BelongsTo { return $this->belongsTo(PurchaseReceipt::class); }
    public function purchaseOrderItem(): BelongsTo { return $this->belongsTo(PurchaseOrderItem::class, 'purchase_order_item_id'); }
    public function item(): BelongsTo { return $this->belongsTo(Item::class); }
}
