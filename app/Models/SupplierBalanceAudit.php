<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Concerns\HasUuids;
use Illuminate\Database\Eloquent\Relations\BelongsTo;

class SupplierBalanceAudit extends BaseModel
{
    use HasUuids;

    protected $table = 'supplier_balance_audit';

    protected $fillable = [
        'workspace_id', 'supplier_id', 'transaction_type', 'amount', 'balance_after',
        'reference', 'description', 'created_at',
    ];

    protected $casts = [
        'amount' => 'decimal:2',
        'balance_after' => 'decimal:2',
    ];

    public function workspace(): BelongsTo { return $this->belongsTo(Workspace::class); }
    public function supplier(): BelongsTo { return $this->belongsTo(Supplier::class); }
}
