<?php

use App\Models\PageSection;
use Illuminate\Database\Migrations\Migration;

// The company was founded in 2022, not 2020. Only the year is replaced, so texts edited in the admin panel are kept.
return new class extends Migration
{
    private const TEXTS = ['about' => ['heading', 'body'], 'hero' => ['t3'], 'seo' => ['aboutText']];

    public function up(): void
    {
        foreach (self::TEXTS as $section => $keys) {
            $row = PageSection::firstWhere('key', $section);
            if (! $row) {
                continue; // A new database: the seeder fills it with the new content.
            }
            $data = $row->data;
            foreach ($keys as $key) {
                if (is_string($data[$key] ?? null)) {
                    $data[$key] = preg_replace('/\b((?:established|founded) in|since) 2020\b/i', '$1 2022', $data[$key]);
                }
            }
            $row->data = $data;
            $row->save();
        }
    }

    public function down(): void {}
};
