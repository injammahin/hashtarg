<?php

use App\Models\Review;
use App\Models\Service;
use App\Services\SiteContent;
use Illuminate\Database\Migrations\Migration;

// Adds the new client reviews after the existing ones. Reviews already in the admin panel are kept, and a client who is already listed is not added twice.
return new class extends Migration
{
    public function up(): void
    {
        if (! Service::exists()) {
            return; // A new database: the seeder fills it with the new content.
        }
        $listed = Review::pluck('client')->map(fn ($c) => mb_strtolower($c))->all();
        $position = (int) Review::max('position');
        // The first two reviews were on the website before.
        foreach (array_slice(SiteContent::original()['reviews'], 2) as $r) {
            if (! in_array(mb_strtolower($r['a']), $listed, true)) {
                Review::create(['quote' => $r['q'], 'rating' => $r['r'], 'client' => $r['a'], 'country' => $r['l'], 'position' => ++$position]);
            }
        }
    }

    public function down(): void {}
};
