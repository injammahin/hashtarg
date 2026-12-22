<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    public function up(): void
    {
        Schema::create('services', function (Blueprint $table) {
            $table->id();
            $table->unsignedInteger('position')->default(0)->index();
            $table->string('path', 120)->index();
            $table->string('name', 40)->index(); // short label, also the portfolio category
            $table->string('title', 120);
            $table->string('short_name', 80);
            $table->string('icon', 30);
            $table->text('description');
            $table->json('points');
            $table->json('applications');
            $table->string('image');
            $table->json('faq');
            $table->string('seo_title', 160)->nullable();
            $table->string('seo_description', 400)->nullable();
            $table->timestamps();
        });

        Schema::create('projects', function (Blueprint $table) {
            $table->id();
            $table->unsignedInteger('position')->default(0)->index();
            $table->foreignId('service_id')->constrained()->restrictOnDelete();
            $table->string('title', 120);
            $table->string('description', 200);
            $table->string('image');
            $table->timestamps();
        });

        Schema::create('reviews', function (Blueprint $table) {
            $table->id();
            $table->unsignedInteger('position')->default(0)->index();
            $table->string('client', 80);
            $table->string('country', 80)->nullable();
            $table->unsignedTinyInteger('rating')->default(5);
            $table->text('quote');
            $table->string('image')->nullable();
            $table->timestamps();
        });

        Schema::create('process_steps', function (Blueprint $table) {
            $table->id();
            $table->unsignedInteger('position')->default(0)->index();
            $table->string('icon', 30);
            $table->string('title', 120);
            $table->text('description');
            $table->timestamps();
        });

        Schema::create('company_figures', function (Blueprint $table) {
            $table->id();
            $table->unsignedInteger('position')->default(0)->index();
            $table->string('icon', 30);
            $table->decimal('value', 10, 2);
            $table->string('suffix', 10)->nullable();
            $table->string('label', 120);
            $table->timestamps();
        });

        // Headings and texts, one row for each part of the website.
        Schema::create('page_sections', function (Blueprint $table) {
            $table->id();
            $table->string('key', 40)->unique();
            $table->json('data');
            $table->timestamps();
        });
    }

    public function down(): void
    {
        foreach (['page_sections', 'company_figures', 'process_steps', 'reviews', 'projects', 'services'] as $table) {
            Schema::dropIfExists($table);
        }
    }
};
