<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Concerns\HasUuids;
use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Relations\BelongsTo;

class PosClosingEntry extends BaseModel
{
    use HasFactory, HasUuids;

    protected $table = 'pos_closing_entries';

    protected $fillable = ['workspace_id', 'entry_number', 'opening_entry_id', 'pos_profile_id', 'user_id', 'opening_time', 'closing_time', 'total_sales', 'total_returns', 'net_sales', 'total_transactions', 'status', 'submitted_at', 'submitted_by', 'notes', 'cancellation_reason', 'cancelled_at', 'cancelled_by'];

    protected $casts = [
        'opening_time' => 'datetime',
        'closing_time' => 'datetime',
        'total_sales' => 'decimal:2',
        'total_returns' => 'decimal:2',
        'net_sales' => 'decimal:2',
        'total_transactions' => 'integer',
        'submitted_at' => 'datetime',
        'cancelled_at' => 'datetime'
    ];

    public function workspace(): BelongsTo { return $this->belongsTo(Workspace::class); }
    public function openingEntry(): BelongsTo { return $this->belongsTo(PosOpeningEntry::class, 'opening_entry_id'); }
    public function posProfile(): BelongsTo { return $this->belongsTo(PosProfile::class, 'pos_profile_id'); }
}
