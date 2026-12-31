<?php

use Illuminate\Foundation\Inspiring;
use Illuminate\Support\Facades\Artisan;

Artisan::command('inspire', function () {
    $this->comment(Inspiring::quote());
})->purpose('Display an inspiring quote');

// Tells Bing, Yandex and the other IndexNow search engines about every page in the sitemap, so new pages are crawled
// within hours. Run after each deployment: php artisan seo:indexnow. The key file is public by design (/<key>.txt).
Artisan::command('seo:indexnow {--site=https://hashtarg.com}', function () {
    $site = rtrim($this->option('site'), '/');
    $key = 'cbe8e0fddcb0c5bbfaadcea44bec7d19';
    $xml = \Illuminate\Support\Facades\Http::timeout(20)->get($site.'/sitemap.xml')->throw()->body();
    preg_match_all('#<loc>([^<]+)</loc>#', $xml, $m);
    $urls = array_values(array_filter($m[1], fn ($u) => str_starts_with($u, $site.'/')));
    foreach (array_chunk($urls, 10000) as $list) {
        $r = \Illuminate\Support\Facades\Http::timeout(30)->post('https://api.indexnow.org/indexnow', [
            'host' => parse_url($site, PHP_URL_HOST), 'key' => $key, 'keyLocation' => $site.'/'.$key.'.txt', 'urlList' => $list,
        ]);
        $this->info(count($list).' addresses sent: HTTP '.$r->status());
    }
})->purpose('Submit the sitemap to IndexNow (Bing and others)');
