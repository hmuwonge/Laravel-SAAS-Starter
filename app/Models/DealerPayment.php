<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Concerns\HasUuids;
use Illuminate\Database\Eloquent\Relations\BelongsTo;

class DealerPayment extends BaseModel
{
    use HasUuids;

    protected $table = 'dealer_payments';

    protected $fillable = [
        'workspace_id', 'dealer_id', 'allocation_id', 'amount', 'payment_method',
        'reference', 'payment_date', 'status', 'notes',
    ];

    protected $casts = [
        'payment_date' => 'date',
        'amount' => 'decimal:2',
    ];

    public function workspace(): BelongsTo { return $this->belongsTo(Workspace::class); }
    public function dealer(): BelongsTo { return $this->belongsTo(Dealer::class); }
    public function allocation(): BelongsTo { return $this->belongsTo(DealerAllocation::class, 'allocation_id'); }
}
