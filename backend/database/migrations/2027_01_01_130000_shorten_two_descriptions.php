<?php

use App\Models\Article;
use Illuminate\Database\Migrations\Migration;

// Two article descriptions longer than Google shows: shortened, unless they were edited in the admin.
return new class extends Migration
{
    public function up(): void
    {
        foreach (json_decode(file_get_contents(database_path('data/short-descriptions.json')), true) as $slug => [$old, $new]) {
            Article::where('slug', $slug)->where('summary', $old)->update(['summary' => $new]);
        }
    }

    public function down(): void {}
};
