<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Concerns\HasUuids;
use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Relations\BelongsTo;

class MigrationError extends Model
{
    use HasUuids;

    protected $table = 'migration_errors';

    protected $fillable = [
        'migration_id', 'entity_progress_id', 'entity_type',
        'record_identifier', 'error_message', 'raw_data',
        'retryable', 'retried',
    ];

    protected $casts = [
        'raw_data' => 'array',
        'retryable' => 'boolean',
        'retried' => 'boolean',
    ];

    public function migration(): BelongsTo
    {
        return $this->belongsTo(PlatformMigration::class, 'migration_id');
    }

    public function entityProgress(): BelongsTo
    {
        return $this->belongsTo(MigrationEntityProgress::class, 'entity_progress_id');
    }
}
