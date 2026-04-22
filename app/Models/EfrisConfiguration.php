<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Concerns\HasUuids;
use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Relations\BelongsTo;

class EfrisConfiguration extends Model
{
    use HasFactory, HasUuids;

    protected $fillable = [
        'workspace_id',
        'tin',
        'token',
        'enabled',
    ];

    protected $casts = [
        'enabled' => 'boolean',
    ];

    public function workspace(): BelongsTo
    {
        return $this->belongsTo(Workspace::class);
    }
}
