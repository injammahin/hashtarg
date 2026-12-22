<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Relations\BelongsTo;

class Article extends Model
{
    protected $guarded = [];

    protected $casts = ['key_points' => 'array', 'faq' => 'array', 'published_on' => 'date:Y-m-d'];

    public function service(): BelongsTo
    {
        return $this->belongsTo(Service::class);
    }
}
