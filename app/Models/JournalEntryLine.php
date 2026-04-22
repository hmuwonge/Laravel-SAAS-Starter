<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Concerns\HasUuids;
use Illuminate\Database\Eloquent\Relations\BelongsTo;

class JournalEntryLine extends BaseModel
{
    use HasUuids;

    protected $table = 'journal_entry_lines';

    protected $fillable = [
        'workspace_id',
        'journal_entry_id',
        'account_id',
        'party_type',
        'party_id',
        'debit',
        'credit',
        'cost_center_id',
        'description',
    ];

    protected $casts = [
        'debit' => 'decimal:2',
        'credit' => 'decimal:2',
    ];

    public function workspace(): BelongsTo
    {
        return $this->belongsTo(Workspace::class);
    }

    public function journalEntry(): BelongsTo
    {
        return $this->belongsTo(JournalEntry::class, 'journal_entry_id');
    }

    public function account(): BelongsTo
    {
        return $this->belongsTo(ChartOfAccount::class, 'account_id');
    }

    public function party()
    {
        if ($this->party_type === 'customer') {
            return $this->belongsTo(Customer::class, 'party_id');
        }

        if ($this->party_type === 'supplier') {
            return $this->belongsTo(Supplier::class, 'party_id');
        }

        return null;
    }
}
