<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Builder;
use Illuminate\Database\Eloquent\Model;

class Booking extends Model
{
    protected $guarded = [];

    protected $casts = ['services' => 'array', 'start_at' => 'datetime', 'end_at' => 'datetime'];

    /** Bookings that keep a time occupied. */
    public function scopeActive(Builder $query): void
    {
        $query->where('status', '!=', 'cancelled');
    }

    public function minutes(): int
    {
        return (int) round($this->start_at->diffInMinutes($this->end_at));
    }

    /** The shape the website and the admin panel use. */
    public function present(): array
    {
        return [
            'id' => $this->reference, 'status' => $this->status, 'created' => $this->created_at->toISOString(),
            'name' => $this->name, 'email' => $this->email, 'company' => $this->company, 'phone' => $this->phone, 'services' => $this->services,
            'via' => $this->method, 'start' => $this->start_at->format('Y-m-d\TH:i:s.v\Z'), 'length' => $this->minutes(), 'tz' => $this->timezone,
            'details' => $this->details, 'note' => $this->note ?? '', 'from' => $this->source, 'first' => $this->first_page, 'page' => $this->sent_from,
        ];
    }
}
