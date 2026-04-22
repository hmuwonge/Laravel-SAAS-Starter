<?php

namespace App\Models;

class Layaway extends BaseModel
{
    protected $fillable = [
        'workspace_id', 'customer_id', 'layaway_no', 'total',
        'paid_amount', 'balance', 'status',
    ];
}
