<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Support\Facades\DB;

// Removes visits recorded before the human check: one page, 0 seconds, no scrolling and no action (robots).
return new class extends Migration
{
    public function up(): void
    {
        $ids = DB::table('page_views')->groupBy('visit')
            ->havingRaw('COUNT(*) = 1 AND MAX(seconds) = 0 AND MAX(scroll) = 0')
            ->whereNotIn('visit', DB::table('visit_events')->select('visit'))
            ->pluck('visit');
        foreach ($ids->chunk(500) as $c) {
            DB::table('page_views')->whereIn('visit', $c)->delete();
        }
    }

    public function down(): void {}
};
