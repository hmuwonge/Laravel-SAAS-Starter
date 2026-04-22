<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Concerns\HasUuids;
use Illuminate\Database\Eloquent\Relations\BelongsTo;

class PaymentEntry extends BaseModel
{
    use HasUuids, \App\Traits\;

    protected $table = 'payment_entries';

    protected $fillable = [
        'workspace_id',
        'payment_number',
        'payment_type',
        'party_type',
        'party_id',
        'account_id',
        'paid_to',
        'amount',
        'payment_method',
        'reference_number',
        'payment_date',
        'status',
        'source_type',
        'notes',
        'created_by',
    ];

    protected $casts = [
        'amount' => 'decimal:2',
        'payment_date' => 'date',
    ];

    public function workspace(): BelongsTo
    {
        return $this->belongsTo(Workspace::class);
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

    public function account(): BelongsTo
    {
        return $this->belongsTo(ChartOfAccount::class, 'account_id');
    }

    public function paidToAccount(): BelongsTo
    {
        return $this->belongsTo(ChartOfAccount::class, 'paid_to');
    }

    public function references()
    {
        return $this->hasMany(PaymentEntryReference::class, 'payment_entry_id');
    }

    /**
     * Get the journal entry for this payment entry (via polymorphic relationship).
     */
    public function journalEntry()
    {
        return $this->morphOne(JournalEntry::class, 'journalable');
    }

    public function creator(): BelongsTo
    {
        return $this->belongsTo(User::class, 'created_by');
    }
}
