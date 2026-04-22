<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Concerns\HasUuids;
use Illuminate\Database\Eloquent\Relations\BelongsTo;
use Illuminate\Database\Eloquent\Relations\HasMany;
use Illuminate\Database\Eloquent\Relations\MorphTo;

class JournalEntry extends BaseModel
{
    use HasUuids;
    protected $table = 'journal_entries';
    protected $fillable = ['workspace_id', 'entry_no', 'entry_date', 'type', 'status', 'description', 'created_by', 'journalable_type', 'journalable_id'];
    protected $casts = ['entry_date' => 'date'];
    public function workspace(): BelongsTo { return $this->belongsTo(Workspace::class); }
    public function lines(): HasMany { return $this->hasMany(JournalEntryLine::class, 'journal_entry_id'); }
    public function journalable(): MorphTo { return $this->morphTo(); }
}
