<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Concerns\HasUuids;
use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Relations\BelongsTo;
use Illuminate\Database\Eloquent\Relations\HasMany;

class MigrationEntityProgress extends Model
{
    use HasUuids;

    protected $table = 'migration_entity_progress';

    protected $fillable = [
        'migration_id', 'entity_type', 'status', 'total_records',
        'imported_records', 'skipped_records', 'error_records',
        'error_message', 'started_at', 'completed_at',
    ];

    protected $casts = [
        'total_records' => 'integer',
        'imported_records' => 'integer',
        'skipped_records' => 'integer',
        'error_records' => 'integer',
        'started_at' => 'datetime',
        'completed_at' => 'datetime',
    ];

    public function migration(): BelongsTo
    {
        return $this->belongsTo(PlatformMigration::class, 'migration_id');
    }

    public function errors(): HasMany
    {
        return $this->hasMany(MigrationError::class, 'entity_progress_id');
    }
}
