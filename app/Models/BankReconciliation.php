<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Concerns\HasUuids;
use Illuminate\Database\Eloquent\Relations\BelongsTo;
use Illuminate\Database\Eloquent\Relations\HasMany;

class BankReconciliation extends BaseModel
{
    use HasUuids;

    protected $table = 'bank_reconciliations';

    protected $fillable = [
        'workspace_id', 'account_id', 'statement_date', 'statement_balance',
        'book_balance', 'difference', 'status', 'reconciled_by', 'reconciled_at',
    ];

    protected $casts = [
        'statement_date' => 'date',
        'statement_balance' => 'decimal:2',
        'book_balance' => 'decimal:2',
        'difference' => 'decimal:2',
        'reconciled_at' => 'datetime',
    ];

    public function workspace(): BelongsTo { return $this->belongsTo(Workspace::class); }
    public function reconciledBy(): BelongsTo { return $this->belongsTo(User::class, 'reconciled_by'); }
    public function lines(): HasMany { return $this->hasMany(BankReconciliationLine::class, 'reconciliation_id'); }
}
