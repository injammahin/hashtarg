<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

// The website's own visitor log. No IP address, cookie or personal detail is stored: a visit is a random number kept by the browser tab.
return new class extends Migration
{
    public function up(): void
    {
        Schema::create('page_views', function (Blueprint $t) {
            $t->id();
            $t->string('visit', 32)->index();
            $t->string('path', 255);
            $t->string('source', 120)->nullable();
            $t->char('country', 2)->nullable();
            $t->string('device', 10)->nullable();
            $t->string('browser', 20)->nullable();
            $t->string('os', 20)->nullable();
            $t->unsignedInteger('seconds')->default(0);
            $t->unsignedTinyInteger('scroll')->default(0);
            $t->timestamps();
            $t->index('created_at');
            $t->index('updated_at');
        });
        Schema::create('visit_events', function (Blueprint $t) {
            $t->id();
            $t->string('visit', 32)->index();
            $t->string('path', 255);
            $t->string('name', 40);
            $t->string('label', 200)->nullable();
            $t->timestamp('created_at')->nullable()->index();
        });
    }

    public function down(): void
    {
        Schema::dropIfExists('visit_events');
        Schema::dropIfExists('page_views');
    }
};
