<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Concerns\HasUuids;
use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Relations\BelongsTo;
use Illuminate\Database\Eloquent\Relations\HasMany;

class PlatformMigration extends Model
{
    use HasUuids;

    protected $table = 'platform_migrations';

    protected $fillable = [
        'workspace_id', 'connection_id', 'platform', 'status', 'entities',
        'total_records', 'processed_records', 'imported_records',
        'skipped_records', 'error_records', 'error_message',
        'started_at', 'completed_at',
    ];

    protected $casts = [
        'entities' => 'array',
        'total_records' => 'integer',
        'processed_records' => 'integer',
        'imported_records' => 'integer',
        'skipped_records' => 'integer',
        'error_records' => 'integer',
        'started_at' => 'datetime',
        'completed_at' => 'datetime',
    ];

    public function workspace(): BelongsTo
    {
        return $this->belongsTo(Workspace::class);
    }

    public function connection(): BelongsTo
    {
        return $this->belongsTo(PlatformConnection::class, 'connection_id');
    }

    public function entityProgress(): HasMany
    {
        return $this->hasMany(MigrationEntityProgress::class, 'migration_id');
    }

    public function errors(): HasMany
    {
        return $this->hasMany(MigrationError::class, 'migration_id');
    }
}
