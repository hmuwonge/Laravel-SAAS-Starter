<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Concerns\HasUuids;
use Illuminate\Database\Eloquent\Relations\BelongsTo;

class FileVersion extends BaseModel
{
    use HasUuids;

    protected $table = 'file_versions';

    protected $fillable = [
        'file_id',
        'version_number',
        'uploaded_by',
        'file_path',
        'file_size',
        'mime_type',
        'created_at',
    ];

    protected $casts = [
        'file_size' => 'integer',
    ];

    public function file(): BelongsTo
    {
        return $this->belongsTo(CollectionFile::class, 'file_id');
    }

    public function uploadedBy(): BelongsTo
    {
        return $this->belongsTo(User::class, 'uploaded_by');
    }
}
