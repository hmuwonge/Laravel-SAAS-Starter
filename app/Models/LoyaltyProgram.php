<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Concerns\HasUuids;
use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Relations\BelongsTo;

class LoyaltyProgram extends BaseModel
{
    use HasFactory, HasUuids;

    protected $table = 'loyalty_programs';

    protected $fillable = ['workspace_id', 'name', 'collection_factor', 'conversion_factor', 'min_redemption_points', 'points_expire', 'expiry_days', 'status'];

    protected $casts = ['collection_factor' => 'decimal:4', 'conversion_factor' => 'decimal:4', 'points_expire' => 'boolean'];

    public function workspace(): BelongsTo { return $this->belongsTo(Workspace::class); }
}
