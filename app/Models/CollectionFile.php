<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Concerns\HasUuids;
use Illuminate\Database\Eloquent\Relations\BelongsTo;

class CollectionFile extends BaseModel
{
    use HasUuids;

    protected $table = 'collection_files';

    protected $fillable = [
        'collection_id', 'file_id',
    ];

    public function collection(): BelongsTo { return $this->belongsTo(Collection::class); }
    public function file(): BelongsTo { return $this->belongsTo(File::class); }
}
