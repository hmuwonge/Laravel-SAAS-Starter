<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Concerns\HasUuids;
use Illuminate\Database\Eloquent\Relations\BelongsTo;

class BankReconciliationLine extends BaseModel
{
    use HasUuids;

    protected $table = 'bank_reconciliation_lines';

    protected $fillable = [
        'reconciliation_id', 'journal_entry_line_id', 'is_reconciled', 'reconciled_at',
    ];

    protected $casts = [
        'is_reconciled' => 'boolean',
        'reconciled_at' => 'datetime',
    ];

    public function reconciliation(): BelongsTo { return $this->belongsTo(BankReconciliation::class); }
}
