<?php

use App\Models\Service;
use App\Models\SpecialistPage;
use App\Services\SiteContent;
use Illuminate\Database\Migrations\Migration;

// 80 articles for UK, Canadian, Australian, European and global readers: added at the top when missing, and listed on their specialist pages. Existing edits are kept.
return new class extends Migration
{
    public function up(): void
    {
        if (! Service::exists()) {
            return; // A new database: the seeder adds everything.
        }
        $content = app(SiteContent::class);
        $have = $content->all()['posts'];
        $known = array_column($have, 'slug');
        $new = array_values(array_filter(SiteContent::original()['posts'], fn ($p) => ! in_array($p['slug'], $known, true)));
        if ($new) {
            $content->save('posts', [...$new, ...$have]);
        }
        $links = json_decode(file_get_contents(database_path('data/world-article-links.json')), true);
        foreach ($links as $slug => $add) {
            $page = SpecialistPage::where('slug', $slug)->first();
            if ($page) {
                $page->update(['articles' => array_values(array_unique([...$add, ...($page->articles ?? [])]))]);
            }
        }
    }

    public function down(): void {}
};
