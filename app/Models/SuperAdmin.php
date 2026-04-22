<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Concerns\HasUuids;
use Illuminate\Database\Eloquent\Relations\BelongsTo;

class SuperAdmin extends BaseModel
{
    use HasUuids;

    protected $table = 'super_admins';

    protected $fillable = [
        'account_id', 'email', 'name', 'is_active', 'last_login_at',
    ];

    protected $casts = [
        'is_active' => 'boolean',
        'last_login_at' => 'datetime',
    ];

    public function account(): BelongsTo { return $this->belongsTo(Account::class); }
}
