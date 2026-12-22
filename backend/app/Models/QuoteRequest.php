<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;

class QuoteRequest extends Model
{
    protected $guarded = [];

    protected $casts = ['services' => 'array'];

    /** The shape the admin panel uses. */
    public function present(): array
    {
        return [
            'id' => $this->reference, 'kind' => $this->kind, 'status' => $this->status, 'created' => $this->created_at->toISOString(),
            'name' => $this->name, 'email' => $this->email, 'company' => $this->company, 'phone' => $this->phone, 'services' => $this->services,
            'size' => $this->size, 'ready' => $this->ready, 'when' => $this->deadline, 'budget' => $this->budget, 'use' => $this->purpose, 'details' => $this->details,
            'from' => $this->source, 'first' => $this->first_page, 'page' => $this->sent_from,
        ];
    }
}
