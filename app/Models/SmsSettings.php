<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Concerns\HasUuids;
use Illuminate\Database\Eloquent\Relations\BelongsTo;

class SmsSettings extends BaseModel
{
    use HasUuids;

    protected $table = 'sms_settings';

    protected $fillable = [
        'workspace_id', 'provider', 'is_enabled',
        'websms_api_key', 'websms_api_token', 'websms_sender_id',
        'twilio_account_sid', 'twilio_auth_token', 'twilio_phone_number',
        'generic_api_url', 'generic_body_template', 'generic_headers',
        'daily_limit', 'monthly_limit',
    ];

    protected $casts = [
        'is_enabled' => 'boolean',
        'generic_headers' => 'array',
        'daily_limit' => 'integer',
        'monthly_limit' => 'integer',
    ];

    public function workspace(): BelongsTo { return $this->belongsTo(Workspace::class); }
}
