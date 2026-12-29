<?php

use App\Models\Article;
use App\Services\SiteContent;
use Illuminate\Database\Migrations\Migration;

// Publishes the scheduled articles now: each one still dated in the future takes its new date from the original content.
return new class extends Migration
{
    public function up(): void
    {
        $dates = array_column(SiteContent::original()['posts'], 'd', 'slug');
        Article::whereDate('published_on', '>', now()->toDateString())->get()->each(function ($a) use ($dates) {
            if (isset($dates[$a->slug]) && $dates[$a->slug] <= now()->toDateString()) {
                $a->update(['published_on' => $dates[$a->slug]]);
            }
        });
    }

    public function down(): void {}
};
