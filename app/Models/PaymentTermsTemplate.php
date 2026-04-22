<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Concerns\HasUuids;
use Illuminate\Database\Eloquent\Relations\BelongsTo;

class PaymentTermsTemplate extends BaseModel
{
    use HasUuids;

    protected $table = 'payment_terms_templates';

    protected $fillable = [
        'workspace_id', 'name', 'description', 'terms',
    ];

    protected $casts = [
        'terms' => 'array',
    ];

    public function workspace(): BelongsTo { return $this->belongsTo(Workspace::class); }
}
