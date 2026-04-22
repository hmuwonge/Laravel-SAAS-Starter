<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Concerns\HasUuids;
use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Relations\BelongsTo;
use Illuminate\Database\Eloquent\Relations\HasMany;

class FiscalYear extends Model
{
    use HasFactory, HasUuids;

    protected $table = 'fiscal_years';

    protected $fillable = [
        'workspace_id',
        'year_start',
        'year_end',
        'is_active',
        'is_closed',
        'closed_at',
    ];

    protected $casts = [
        'year_start' => 'date',
        'year_end' => 'date',
        'is_active' => 'boolean',
        'is_closed' => 'boolean',
        'closed_at' => 'datetime',
    ];

    public function workspace(): BelongsTo
    {
        return $this->belongsTo(Workspace::class);
    }

    public function glEntries(): HasMany
    {
        return $this->hasMany(GLEntry::class);
    }
}
