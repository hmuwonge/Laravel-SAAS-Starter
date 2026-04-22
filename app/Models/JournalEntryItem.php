<?php

namespace App\Models;

class JournalEntryItem extends BaseModel
{
    protected $fillable = [
        'workspace_id', 'journal_entry_id', 'account_id',
        'debit', 'credit', 'description',
    ];

    protected $casts = [
        'debit' => 'float',
        'credit' => 'float',
    ];

    public function journalEntry()
    {
        return $this->belongsTo(JournalEntry::class);
    }
}
