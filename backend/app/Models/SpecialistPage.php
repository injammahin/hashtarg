<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Relations\BelongsTo;

/** A focused landing page under a main service, such as Pitch deck design under PowerPoint. */
class SpecialistPage extends Model
{
    protected $guarded = [];

    protected function casts(): array
    {
        return ['points' => 'array', 'applications' => 'array', 'deliverables' => 'array', 'faq' => 'array', 'articles' => 'array'];
    }

    public function service(): BelongsTo
    {
        return $this->belongsTo(Service::class);
    }
}
