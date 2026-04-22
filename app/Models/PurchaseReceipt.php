<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Concerns\HasUuids;
use Illuminate\Database\Eloquent\Relations\BelongsTo;
use Illuminate\Database\Eloquent\Relations\HasMany;

class PurchaseReceipt extends BaseModel
{
    use HasUuids;

    protected $table = 'purchase_receipts';

    protected $fillable = [
        'workspace_id', 'receipt_no', 'purchase_order_id', 'supplier_id',
        'warehouse_id', 'status', 'received_date', 'received_by',
        'notes', 'created_at', 'updated_at',
    ];

    protected $casts = [
        'received_date' => 'date',
    ];

    public function workspace(): BelongsTo { return $this->belongsTo(Workspace::class); }
    public function purchaseOrder(): BelongsTo { return $this->belongsTo(PurchaseOrder::class, 'purchase_order_id'); }
    public function supplier(): BelongsTo { return $this->belongsTo(Supplier::class); }
    public function warehouse(): BelongsTo { return $this->belongsTo(Warehouse::class); }
    public function receivedBy(): BelongsTo { return $this->belongsTo(User::class, 'received_by'); }
    public function items(): HasMany { return $this->hasMany(PurchaseReceiptItem::class); }
}
