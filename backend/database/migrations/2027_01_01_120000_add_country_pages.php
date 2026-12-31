<?php

use App\Models\Service;
use App\Services\SiteContent;
use Illuminate\Database\Migrations\Migration;

// Country landing pages (presentation design agency USA, UK, Canada, Australia, Europe): added when missing. Existing edits are kept.
return new class extends Migration
{
    public function up(): void
    {
        if (! Service::exists()) {
            return; // A new database: the seeder adds everything.
        }
        $content = app(SiteContent::class);
        $have = $content->all()['subs'];
        $known = array_column($have, 'slug');
        $new = array_values(array_filter(SiteContent::original()['subs'], fn ($p) => str_starts_with($p['slug'], 'presentation-design-agency-') && ! in_array($p['slug'], $known, true)));
        if ($new) {
            $content->save('subs', [...$have, ...$new]);
        }
    }

    public function down(): void {}
};
