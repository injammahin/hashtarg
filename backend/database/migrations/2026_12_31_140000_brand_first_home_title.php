<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Support\Facades\DB;

// The brand name first in the home page title, so searches for "Hashtarg" match it. A title changed in the admin panel is kept.
return new class extends Migration
{
    public function up(): void
    {
        $row = DB::table('page_sections')->where('key', 'seo')->first();
        $data = $row ? json_decode($row->data, true) : null;
        if (($data['home'] ?? '') === 'Presentation Design & Data Analysis Agency | Hashtarg') {
            $data['home'] = 'Hashtarg | Presentation Design & Data Analysis Agency';
            DB::table('page_sections')->where('id', $row->id)->update(['data' => json_encode($data, JSON_UNESCAPED_UNICODE | JSON_UNESCAPED_SLASHES)]);
        }
    }

    public function down(): void {}
};
