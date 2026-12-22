<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;

class Availability extends Model
{
    public const DEFAULTS = ['days' => [1, 2, 3, 4, 5], 'start' => '10:00', 'end' => '18:00', 'length' => 30, 'notice' => 12, 'horizon' => 60, 'tz' => 'Asia/Dhaka', 'blocked' => []];

    protected $table = 'availability';

    protected $guarded = [];

    protected $casts = ['data' => 'array'];

    /** The settings, always complete and in the same order. */
    public function settings(): array
    {
        return array_map(fn ($key) => $this->data[$key] ?? self::DEFAULTS[$key], array_combine(array_keys(self::DEFAULTS), array_keys(self::DEFAULTS)));
    }

    public static function row(): self
    {
        return self::query()->first() ?? self::create(['data' => self::DEFAULTS]);
    }
}
