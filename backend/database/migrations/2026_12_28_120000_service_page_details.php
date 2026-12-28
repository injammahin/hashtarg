<?php

use App\Models\Review;
use App\Models\Service;
use App\Services\SiteContent;
use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

// Service pages for search: a main heading, deliverables, delivery time, a starting price, more questions and reviews linked to a service.
return new class extends Migration
{
    public function up(): void
    {
        Schema::table('services', function (Blueprint $table) {
            $table->string('heading', 120)->nullable()->after('title');
            $table->json('deliverables')->nullable()->after('applications');
            $table->string('delivery', 200)->nullable()->after('deliverables');
            $table->string('price', 80)->nullable()->after('delivery');
        });
        Schema::table('reviews', function (Blueprint $table) {
            $table->foreignId('service_id')->nullable()->after('id')->constrained()->nullOnDelete();
        });

        if (! Service::exists()) {
            return; // A new database: the seeder fills it with the new content.
        }
        // Existing services get the new texts. Prices are left as they are.
        foreach (SiteContent::original()['services'] as $s) {
            Service::where('path', $s['path'])->update([
                'heading' => $s['heading'] ?? null, 'description' => $s['text'], 'deliverables' => json_encode($s['deliver'] ?? []),
                'delivery' => $s['time'] ?? null, 'faq' => json_encode($s['faq'] ?? []), 'process' => json_encode($s['steps'] ?? []),
                'seo_title' => $s['seoT'] ?? null, 'seo_description' => $s['seoD'] ?? null,
            ]);
        }
        $ids = Service::pluck('id', 'name');
        foreach (SiteContent::original()['reviews'] as $r) {
            if (! empty($r['svc'])) {
                Review::where('client', $r['a'])->whereNull('service_id')->update(['service_id' => $ids[$r['svc']] ?? null]);
            }
        }
        $content = app(SiteContent::class);
        foreach (['hero', 'servicePage'] as $k) {
            $content->save($k, []); // adds the new texts and keeps the edited ones
        }
    }

    public function down(): void
    {
        Schema::table('reviews', fn (Blueprint $table) => $table->dropConstrainedForeignId('service_id'));
        Schema::table('services', fn (Blueprint $table) => $table->dropColumn(['heading', 'deliverables', 'delivery', 'price']));
    }
};
