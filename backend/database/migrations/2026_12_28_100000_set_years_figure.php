<?php

use App\Models\CompanyFigure;
use Illuminate\Database\Migrations\Migration;

// The years figure becomes 4+. Only the original value is changed, so a figure edited in the admin panel is kept.
return new class extends Migration
{
    public function up(): void
    {
        CompanyFigure::where('icon', 'experience')->where('value', 6)->update(['value' => 4]);
    }

    public function down(): void {}
};
