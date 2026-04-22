<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Concerns\HasUuids;
use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Relations\BelongsTo;
use Illuminate\Database\Eloquent\Relations\HasMany;

class CustomerGroup extends Model
{
    use HasFactory, HasUuids;

    protected $table = 'customer_groups';

    protected $fillable = [
        'workspace_id',
        'name',
        'description',
        'discount_percent',
        'is_default',
    ];

    protected $casts = [
        'discount_percent' => 'integer',
        'is_default' => 'boolean',
    ];

    public function workspace(): BelongsTo
    {
        return $this->belongsTo(Workspace::class);
    }

    public function customers(): HasMany
    {
        return $this->hasMany(Customer::class);
    }
}
