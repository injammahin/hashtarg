<?php

use App\Models\PageSection;
use App\Models\Service;
use App\Services\SiteContent;
use Illuminate\Database\Migrations\Migration;

// The new portfolio and the home page video: the project list is replaced with the original one, and images that pointed at the removed files are moved to the new ones.
// Images uploaded in the admin panel are kept.
return new class extends Migration
{
    private const OLD = ['capital-deck', 'cashflow', 'category-violet', 'commerce-violet', 'dryden', 'executive-green', 'finance-night', 'health-deck', 'hometrust',
        'intersection', 'manufacturing', 'marquis', 'performance', 'revenue-dark', 'revenue-teal', 'sales-channel', 'sparkpr'];

    public function up(): void
    {
        if (! Service::exists()) {
            return; // A new database: the seeder fills it with the new content.
        }
        $original = SiteContent::original();
        $content = app(SiteContent::class);
        $content->save('work', $original['work']);
        $content->save('home', []); // adds the new video texts and keeps the edited ones
        $content->save('labels', []);

        foreach ($original['services'] as $s) {
            Service::where('path', $s['path'])
                ->where(fn ($q) => $q->whereIn('image', self::OLD)->orWhere(fn ($q) => $q->where('path', '/custom-web-portals')->where('image', '/photos/laptop-dashboard.webp')))
                ->update(['image' => $s['cover']]);
        }

        $about = PageSection::firstWhere('key', 'about');
        if ($about && in_array($about->data['img'] ?? null, self::OLD, true)) {
            $about->data = ['img' => $original['about']['img']] + $about->data;
            $about->save();
        }
    }

    public function down(): void {}
};
