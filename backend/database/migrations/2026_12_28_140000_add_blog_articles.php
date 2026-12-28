<?php

use App\Models\Service;
use App\Services\SiteContent;
use Illuminate\Database\Migrations\Migration;

// New blog articles: the ones the database does not have yet are added at the top. Existing articles and their edits are kept.
return new class extends Migration
{
    public function up(): void
    {
        if (! Service::exists()) {
            return; // A new database: the seeder adds every article.
        }
        $content = app(SiteContent::class);
        $have = $content->all()['posts'];
        $known = array_column($have, 'slug');
        $new = array_values(array_filter(SiteContent::original()['posts'], fn ($p) => ! in_array($p['slug'], $known, true)));
        if ($new) {
            $content->save('posts', [...$new, ...$have]);
        }
    }

    public function down(): void {}
};
