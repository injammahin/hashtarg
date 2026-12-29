<?php

use App\Models\Service;
use App\Models\SpecialistPage;
use App\Services\SiteContent;
use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

// Specialist service pages (pitch deck design, sales presentations …), each under a main service.
return new class extends Migration
{
    public function up(): void
    {
        Schema::create('specialist_pages', function (Blueprint $t) {
            $t->id();
            $t->foreignId('service_id')->constrained()->cascadeOnDelete();
            $t->string('slug');
            $t->string('title');
            $t->string('heading')->nullable();
            $t->text('description');
            $t->longText('about')->nullable();
            $t->json('points')->nullable();
            $t->json('applications')->nullable();
            $t->json('deliverables')->nullable();
            $t->string('delivery')->nullable();
            $t->string('price')->nullable();
            $t->string('image')->nullable();
            $t->string('keywords')->nullable();
            $t->json('articles')->nullable();
            $t->json('faq')->nullable();
            $t->string('seo_title')->nullable();
            $t->string('seo_description', 400)->nullable();
            $t->unsignedInteger('position')->default(0);
            $t->timestamps();
        });

        // An existing website gets the original pages. A new database is filled by the seeder.
        if (Service::exists() && SpecialistPage::doesntExist()) {
            $names = Service::pluck('name')->map(fn ($n) => mb_strtolower($n))->all();
            $pages = array_values(array_filter(SiteContent::original()['subs'] ?? [], fn ($p) => in_array(mb_strtolower($p['svc']), $names, true)));
            if ($pages) {
                app(SiteContent::class)->save('subs', $pages);
            }
        }
    }

    public function down(): void
    {
        Schema::dropIfExists('specialist_pages');
    }
};
