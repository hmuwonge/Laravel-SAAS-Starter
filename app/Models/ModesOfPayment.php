<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Concerns\HasUuids;
use Illuminate\Database\Eloquent\Relations\BelongsTo;

class ModesOfPayment extends BaseModel
{
    use HasUuids;
    protected $table = 'modes_of_payment';
    protected $fillable = ['workspace_id', 'name', 'type', 'account_id', 'is_active', 'description'];
    protected $casts = ['is_active' => 'boolean'];
    public function workspace(): BelongsTo { return $this->belongsTo(Workspace::class); }
}
