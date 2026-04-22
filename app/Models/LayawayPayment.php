<?php

namespace App\Models;

class LayawayPayment extends BaseModel
{
    protected $fillable = [
        'workspace_id', 'layaway_id', 'amount',
        'payment_method', 'reference_no', 'payment_date',
    ];

    protected $casts = [
        'payment_date' => 'date',
    ];
}
