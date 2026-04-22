<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Concerns\HasUuids;
use Illuminate\Database\Eloquent\Relations\BelongsTo;

class EmailSettings extends BaseModel
{
    use HasUuids;

    protected $table = 'email_settings';

    protected $fillable = [
        'workspace_id', 'mail_driver', 'mail_host', 'mail_port', 'mail_username',
        'mail_password', 'mail_from_address', 'mail_from_name', 'is_active',
    ];

    protected $casts = [
        'is_active' => 'boolean',
    ];

    public function workspace(): BelongsTo { return $this->belongsTo(Workspace::class); }
}
