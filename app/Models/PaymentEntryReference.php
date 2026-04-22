<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Concerns\HasUuids;
use Illuminate\Database\Eloquent\Relations\BelongsTo;

class PaymentEntryReference extends BaseModel
{
    use HasUuids;

    protected $fillable = [
        'workspace_id', 'payment_entry_id', 'reference_type',
        'reference_id', 'allocated_amount',
    ];

    protected $casts = [
        'allocated_amount' => 'decimal:2',
    ];

    public function paymentEntry(): BelongsTo
    {
        return $this->belongsTo(PaymentEntry::class, 'payment_entry_id');
    }
}
