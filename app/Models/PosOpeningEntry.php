<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Concerns\HasUuids;
use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Relations\BelongsTo;

class PosOpeningEntry extends BaseModel
{
    use HasFactory, HasUuids;

    protected $table = 'pos_opening_entries';

    protected $fillable = ['workspace_id', 'entry_number', 'pos_profile_id', 'user_id', 'warehouse_id', 'opening_time', 'status', 'notes', 'cancellation_reason', 'cancelled_at', 'cancelled_by'];

    protected $casts = ['opening_time' => 'datetime', 'cancelled_at' => 'datetime'];

    public function workspace(): BelongsTo { return $this->belongsTo(Workspace::class); }
    public function posProfile(): BelongsTo { return $this->belongsTo(PosProfile::class); }
    public function user(): BelongsTo { return $this->belongsTo(User::class); }
    public function warehouse(): BelongsTo { return $this->belongsTo(Warehouse::class); }
}
