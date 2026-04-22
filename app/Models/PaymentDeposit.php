<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Concerns\HasUuids;
use Illuminate\Database\Eloquent\Relations\BelongsTo;

class PaymentDeposit extends BaseModel
{
    use HasUuids, \App\Traits\;

    protected $table = 'payment_deposits';

    protected $fillable = [
        'account_id',
        'workspace_id',
        'payment_id',
        'subscription_id',
        'amount',
        'currency',
        'deposit_date',
        'status',
        'notes',
        'bank_reference',
        'period_months',
        'expected_amount',
        'customer_notes',
        'review_notes',
        'receipt_url',
    ];

    protected $casts = [
        'amount' => 'decimal:2',
        'expected_amount' => 'decimal:2',
        'deposit_date' => 'date',
        'period_months' => 'integer',
    ];

    public function workspace(): BelongsTo
    {
        return $this->belongsTo(Workspace::class);
    }

    public function payment(): BelongsTo
    {
        return $this->belongsTo(Payment::class, 'payment_id');
    }

    public function account(): BelongsTo
    {
        return $this->belongsTo(Account::class);
    }

    public function subscription(): BelongsTo
    {
        return $this->belongsTo(Subscription::class);
    }
}
