<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Concerns\HasUuids;
use Illuminate\Database\Eloquent\Relations\BelongsTo;

class StorageSetting extends BaseModel
{
    use HasUuids;

    protected $table = 'storage_settings';

    protected $fillable = [
        'workspace_id',
        'driver',
        'config',
        'is_active',
        'is_default',
        'created_by',
        'updated_by',
    ];

    protected $casts = [
        'config' => 'array',
        'is_active' => 'boolean',
        'is_default' => 'boolean',
    ];

    public function workspace(): BelongsTo
    {
        return $this->belongsTo(Workspace::class);
    }

    /**
     * Get the storage configuration for a specific driver
     */
    public function getDiskConfig(): array
    {
        $config = $this->config ?? [];

        return match ($this->driver) {
            'local' => [
                'driver' => 'local',
                'root' => $config['root'] ?? storage_path('app/public'),
                'url' => $config['url'] ?? env('APP_URL').'/storage',
            ],
            'cloudinary' => [
                'driver' => 'cloudinary',
                'cloud_name' => $config['cloud_name'] ?? '',
                'api_key' => $config['api_key'] ?? '',
                'api_secret' => $config['api_secret'] ?? '',
                'url' => $config['url'] ?? null,
            ],
            's3' => [
                'driver' => 's3',
                'key' => $config['key'] ?? '',
                'secret' => $config['secret'] ?? '',
                'region' => $config['region'] ?? 'us-east-1',
                'bucket' => $config['bucket'] ?? '',
                'url' => $config['url'] ?? null,
                'endpoint' => $config['endpoint'] ?? null,
                'use_path_style_endpoint' => $config['use_path_style_endpoint'] ?? false,
            ],
            default => [
                'driver' => 'local',
                'root' => storage_path('app/public'),
            ],
        };
    }

    /**
     * Scope to get the default storage setting for a workspace
     */
    public function scopeDefault($query)
    {
        return $query->where('is_default', true);
    }

    /**
     * Scope to get active storage settings
     */
    public function scopeActive($query)
    {
        return $query->where('is_active', true);
    }
}
