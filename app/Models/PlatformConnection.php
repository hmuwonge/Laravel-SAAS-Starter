<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Concerns\HasUuids;
use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Relations\BelongsTo;
use Illuminate\Database\Eloquent\Relations\HasMany;

class PlatformConnection extends Model
{
    use HasUuids;

    protected $table = 'platform_connections';

    protected $fillable = [
        'workspace_id', 'platform', 'status', 'access_token', 'refresh_token',
        'token_expires_at', 'realm_id', 'account_id', 'organization_id',
        'tenant_xero_id', 'company_name', 'connected_at', 'disconnected_at',
    ];

    protected $casts = [
        'token_expires_at' => 'datetime',
        'connected_at' => 'datetime',
        'disconnected_at' => 'datetime',
    ];

    public function workspace(): BelongsTo
    {
        return $this->belongsTo(Workspace::class);
    }

    public function migrations(): HasMany
    {
        return $this->hasMany(PlatformMigration::class, 'connection_id');
    }

    public function isExpired(): bool
    {
        return $this->token_expires_at && now()->greaterThan($this->token_expires_at);
    }

    public function isConnected(): bool
    {
        return $this->status === 'connected' && ! $this->isExpired();
    }
}
