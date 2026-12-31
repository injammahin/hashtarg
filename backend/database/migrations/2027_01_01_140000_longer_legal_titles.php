<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Support\Facades\DB;

// Legal page titles were too short for Bing: lengthened, unless they were edited in the admin.
return new class extends Migration
{
    public function up(): void
    {
        $row = DB::table('page_sections')->where('key', 'seo')->first();
        $data = $row ? json_decode($row->data, true) : null;
        if (! $data) {
            return;
        }
        foreach (['privacy' => 'Privacy Policy', 'terms' => 'Terms and Conditions'] as $k => $name) {
            if (($data[$k] ?? '') === "$name | Hashtarg") {
                $data[$k] = "$name | Hashtarg Presentation Design Agency";
            }
        }
        DB::table('page_sections')->where('id', $row->id)->update(['data' => json_encode($data, JSON_UNESCAPED_UNICODE | JSON_UNESCAPED_SLASHES)]);
    }

    public function down(): void {}
};
