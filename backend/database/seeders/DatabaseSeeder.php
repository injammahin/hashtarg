<?php

namespace Database\Seeders;

use App\Models\Article;
use App\Models\Availability;
use App\Models\PageSection;
use App\Models\Service;
use App\Models\SpecialistPage;
use App\Models\User;
use App\Services\SiteContent;
use Illuminate\Database\Seeder;

class DatabaseSeeder extends Seeder
{
    /** Safe to run again: content that already exists is never overwritten. */
    public function run(SiteContent $content): void
    {
        $new = Service::doesntExist() && PageSection::doesntExist();
        foreach (SiteContent::original() as $section => $data) {
            if ($new) {
                $content->save($section, $data);
            } elseif ($section === 'posts' && Article::doesntExist()) {
                $content->save($section, $data);
            } elseif ($section === 'subs' && SpecialistPage::doesntExist()) {
                $content->save($section, $data);
            } elseif (! array_is_list($data) && ! PageSection::where('key', $section)->exists()) {
                $content->save($section, $data); // a part of the site added in a later version
            }
        }

        Availability::row();

        if (User::doesntExist()) {
            ['email' => $email, 'password' => $password] = config('app.admin');
            if ($email && $password) {
                User::create(['name' => 'Administrator', 'email' => mb_strtolower($email), 'password' => $password]);
            } else {
                $this->command?->warn('No administrator created. Set ADMIN_EMAIL and ADMIN_PASSWORD in .env and run "php artisan db:seed" again.');
            }
        }
    }
}
