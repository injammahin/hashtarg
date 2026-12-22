<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    public function up(): void
    {
        Schema::create('articles', function (Blueprint $table) {
            $table->id();
            $table->unsignedInteger('position')->default(0)->index();
            $table->string('slug', 120)->index();
            $table->string('title', 160);
            $table->string('topic', 40);
            $table->date('published_on');
            $table->foreignId('service_id')->nullable()->constrained()->nullOnDelete();
            $table->string('image')->nullable();
            $table->string('image_alt')->nullable();
            $table->string('artwork', 30)->nullable();
            $table->string('summary', 400);
            $table->json('key_points');
            $table->mediumText('body');
            $table->json('faq');
            $table->timestamps();
        });

        // Quotation requests and short enquiries.
        Schema::create('quote_requests', function (Blueprint $table) {
            $table->id();
            $table->string('reference', 20)->unique();
            $table->string('kind', 20)->default('quotation');
            $table->string('status', 20)->default('new')->index();
            $table->string('name', 120);
            $table->string('email', 190);
            $table->string('company', 160)->nullable();
            $table->string('phone', 60)->nullable();
            $table->json('services');
            $table->string('size', 160)->nullable();
            $table->string('ready', 160)->nullable();
            $table->string('deadline', 160)->nullable();
            $table->string('budget', 160)->nullable();
            $table->string('purpose', 1000)->nullable();
            $table->text('details')->nullable();
            $table->string('source')->nullable();
            $table->string('first_page')->nullable();
            $table->string('sent_from')->nullable();
            $table->timestamps();
        });

        // Times are stored in UTC.
        Schema::create('bookings', function (Blueprint $table) {
            $table->id();
            $table->string('reference', 20)->unique();
            $table->string('status', 20)->default('pending')->index();
            $table->string('name', 120);
            $table->string('email', 190);
            $table->string('company', 160)->nullable();
            $table->string('phone', 60)->nullable();
            $table->json('services');
            $table->string('method', 40);
            $table->dateTime('start_at')->index();
            $table->dateTime('end_at')->index();
            $table->string('timezone', 64);
            $table->text('details')->nullable();
            $table->text('note')->nullable();
            $table->string('source')->nullable();
            $table->string('first_page')->nullable();
            $table->string('sent_from')->nullable();
            $table->timestamps();
        });

        // One row with the working hours for consultations.
        Schema::create('availability', function (Blueprint $table) {
            $table->id();
            $table->json('data');
            $table->timestamps();
        });
    }

    public function down(): void
    {
        foreach (['availability', 'bookings', 'quote_requests', 'articles'] as $table) {
            Schema::dropIfExists($table);
        }
    }
};
