<?php

namespace App\Providers;

use Illuminate\Cache\RateLimiting\Limit;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\RateLimiter;
use Illuminate\Support\ServiceProvider;

class AppServiceProvider extends ServiceProvider
{
    /**
     * Register any application services.
     */
    public function register(): void
    {
        //
    }

    /**
     * Bootstrap any application services.
     */
    public function boot(): void
    {
        // Enough for a real visitor who makes a mistake, too little for a program that fills in forms.
        RateLimiter::for('leads', fn (Request $request) => [Limit::perMinute(6)->by('m'.$request->ip()), Limit::perHour(30)->by('h'.$request->ip())]);
        RateLimiter::for('login', fn (Request $request) => [Limit::perMinute(6)->by($request->ip()), Limit::perHour(30)->by(mb_strtolower((string) $request->input('email')))]);
    }
}
