<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Concerns\HasUuids;
use Illuminate\Database\Eloquent\Relations\BelongsTo;
use Illuminate\Database\Eloquent\Relations\HasMany;

class SupplierQuotation extends BaseModel
{
    use HasUuids;

    protected $table = 'supplier_quotations';

    protected $fillable = [
        'workspace_id', 'quotation_no', 'supplier_id', 'requisition_id', 'status',
        'valid_until', 'delivery_days', 'payment_terms', 'subtotal', 'tax_amount',
        'tax_breakdown', 'tax_template_id', 'total', 'supplier_reference', 'notes',
        'converted_to_po_id', 'cancellation_reason', 'cancelled_at', 'created_by',
    ];

    protected $casts = [
        'valid_until' => 'date',
        'cancelled_at' => 'datetime',
        'subtotal' => 'decimal:2',
        'tax_amount' => 'decimal:2',
        'total' => 'decimal:2',
        'tax_breakdown' => 'array',
    ];

    public function workspace(): BelongsTo { return $this->belongsTo(Workspace::class); }
    public function supplier(): BelongsTo { return $this->belongsTo(Supplier::class); }
    public function requisition(): BelongsTo { return $this->belongsTo(PurchaseRequisition::class, 'requisition_id'); }
    public function taxTemplate(): BelongsTo { return $this->belongsTo(TaxTemplate::class, 'tax_template_id'); }
    public function createdBy(): BelongsTo { return $this->belongsTo(User::class, 'created_by'); }
    public function items(): HasMany { return $this->hasMany(SupplierQuotationItem::class); }
}
