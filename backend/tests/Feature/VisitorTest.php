<?php

namespace Tests\Feature;

use App\Models\User;
use Illuminate\Foundation\Testing\RefreshDatabase;
use Tests\TestCase;

class VisitorTest extends TestCase
{
    use RefreshDatabase;

    private const UA = 'Mozilla/5.0 (iPhone; CPU iPhone OS 17_0 like Mac OS X) AppleWebKit/605.1.15 (KHTML, like Gecko) Version/17.0 Mobile/15E148 Safari/604.1';

    public function test_visits_are_logged_and_summarised_for_the_admin(): void
    {
        $id = $this->withHeader('User-Agent', self::UA)->postJson('/api/track', ['k' => 'v', 's' => 'abcdefgh12', 'p' => '/blog/excel-shortcuts?x=1', 'f' => 'google.com', 'tz' => 'America/Chicago', 'w' => 390])->assertOk()->json('id');
        $this->withHeader('User-Agent', self::UA)->postJson('/api/track', ['k' => 'p', 's' => 'abcdefgh12', 'id' => $id, 'sec' => 42, 'sc' => 80])->assertNoContent();
        $this->withHeader('User-Agent', self::UA)->postJson('/api/track', ['k' => 'v', 's' => 'abcdefgh12', 'p' => '/get-a-quote', 'tz' => 'America/Chicago'])->assertOk();
        $this->withHeader('User-Agent', self::UA)->postJson('/api/track', ['k' => 'e', 's' => 'abcdefgh12', 'p' => '/get-a-quote', 'n' => 'generate_lead', 'x' => 'quotation'])->assertNoContent();
        // Robots, the admin panel and bad visit numbers are ignored.
        $this->withHeader('User-Agent', 'Googlebot/2.1')->postJson('/api/track', ['k' => 'v', 's' => 'robot12345', 'p' => '/'])->assertNoContent();
        $this->withHeader('User-Agent', self::UA)->postJson('/api/track', ['k' => 'v', 's' => 'abcdefgh12', 'p' => '/admin/dashboard'])->assertNoContent();
        $this->withHeader('User-Agent', self::UA)->postJson('/api/track', ['k' => 'v', 's' => 'x', 'p' => '/'])->assertNoContent();
        $this->withHeader('User-Agent', self::UA)->postJson('/api/track', ['k' => 'v', 's' => 'dhaka12345', 'p' => '/', 'tz' => 'Asia/Dhaka'])->assertNoContent();
        $this->assertDatabaseCount('page_views', 2);
        $this->assertDatabaseHas('page_views', ['path' => '/blog/excel-shortcuts', 'country' => 'US', 'device' => 'Mobile', 'browser' => 'Safari', 'os' => 'iOS', 'seconds' => 42, 'scroll' => 80, 'source' => 'google.com']);

        $this->getJson('/api/admin/visitors')->assertUnauthorized();
        $this->actingAs(User::factory()->create());
        $r = $this->getJson('/api/admin/visitors?days=7&tz=America/New_York')->assertOk();
        $r->assertJsonPath('now.visits', 1)->assertJsonPath('now.views', 2)->assertJsonPath('now.bounce', 0)
            ->assertJsonPath('landing.0.n', '/blog/excel-shortcuts')->assertJsonPath('exits.0.n', '/get-a-quote')
            ->assertJsonPath('countries.0.n', 'US')->assertJsonPath('actions.0.n', 'generate_lead')->assertJsonPath('live.0.pages', 2)
            ->assertJsonCount(7, 'series');
        $this->getJson('/api/admin/visitors/log?days=7&page=9&tz=America/New_York')->assertOk()
            ->assertJsonPath('total', 1)->assertJsonPath('page', 1)->assertJsonPath('pages', 1)->assertJsonPath('log.0.pages.1.p', '/get-a-quote');
        $this->deleteJson('/api/admin/visitors/abcdefgh12')->assertNoContent();
        $this->assertDatabaseCount('page_views', 0);
        $this->assertDatabaseCount('visit_events', 0);
    }
}
