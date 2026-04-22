<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;
//use Illuminate\Database\Eloquent\Model as EloquentModel;

class BaseModel extends Model
{
    public $incrementing = false;
    protected $keyType = 'string';
}
