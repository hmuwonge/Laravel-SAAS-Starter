<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Concerns\HasUuids;
use Illuminate\Database\Eloquent\Relations\BelongsTo;

class Refund extends BaseModel
{
    use HasUuids;

    protected $table = 'refunds';

    protected $fillable = ['workspace_id', 'sale_id', 'original_sale_id', 'amount', 'method', 'processed_by', 'reason'];

    protected $casts = ['amount' => 'decimal:2'];

    public function workspace(): BelongsTo { return $this->belongsTo(Workspace::class); }
    public function sale(): BelongsTo { return $this->belongsTo(Sale::class); }
    public function processedBy(): BelongsTo { return $this->belongsTo(User::class, 'processed_by'); }
}
