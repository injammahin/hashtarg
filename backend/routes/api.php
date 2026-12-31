<?php

use App\Http\Controllers\Api\AuthController;
use App\Http\Controllers\Api\BookingController;
use App\Http\Controllers\Api\ContentController;
use App\Http\Controllers\Api\QuoteController;
use App\Http\Controllers\Api\UploadController;
use App\Http\Controllers\Api\VisitorController;
use Illuminate\Support\Facades\Route;
use Laravel\Sanctum\Http\Middleware\EnsureFrontendRequestsAreStateful;

// Public, so it needs no session and sets no cookies.
Route::withoutMiddleware(EnsureFrontendRequestsAreStateful::class)->group(function () {
    Route::get('content', [ContentController::class, 'index'])->middleware('cache.headers:public;max_age=0;must_revalidate;etag');
    Route::get('content/posts/{slug}', [ContentController::class, 'post'])->where('slug', '[a-z0-9-]+')->middleware('cache.headers:public;max_age=0;must_revalidate;etag');
    Route::get('availability', [BookingController::class, 'availability'])->middleware('throttle:60,1');
    Route::post('bookings', [BookingController::class, 'store'])->middleware('throttle:leads');
    Route::post('quotes', [QuoteController::class, 'store'])->middleware('throttle:leads');
    Route::post('track', [VisitorController::class, 'track'])->middleware('throttle:300,1');
});

Route::prefix('admin')->group(function () {
    Route::post('login', [AuthController::class, 'login'])->middleware('throttle:login');

    Route::middleware('auth:sanctum')->group(function () {
        Route::get('me', [AuthController::class, 'me']);
        Route::post('logout', [AuthController::class, 'logout']);
        Route::put('password', [AuthController::class, 'password'])->middleware('throttle:10,1');
        Route::get('content', [ContentController::class, 'full']);
        Route::put('content/{section}', [ContentController::class, 'update']);
        Route::post('uploads', [UploadController::class, 'store']);

        Route::get('requests', [BookingController::class, 'index']);
        Route::get('visitors', [VisitorController::class, 'stats']);
        Route::get('visitors/log', [VisitorController::class, 'log']);
        Route::delete('visitors/{visit}', [VisitorController::class, 'destroy']);
        Route::put('availability', [BookingController::class, 'saveAvailability']);
        Route::patch('bookings/{booking:reference}', [BookingController::class, 'update']);
        Route::delete('bookings/{booking:reference}', [BookingController::class, 'destroy']);
        Route::patch('quotes/{quote:reference}', [QuoteController::class, 'update']);
        Route::delete('quotes/{quote:reference}', [QuoteController::class, 'destroy']);
    });
});
