<?php

namespace Tests\Feature;

use App\Services\SiteContent;
use App\Models\Article;
use App\Models\Availability;
use App\Models\Booking;
use App\Models\QuoteRequest;
use App\Models\User;
use Illuminate\Foundation\Testing\RefreshDatabase;
use Illuminate\Support\Facades\Mail;
use Tests\TestCase;

class RequestsTest extends TestCase
{
    use RefreshDatabase;

    private const PERSON = ['name' => 'Ana Example', 'email' => 'ana@example.com', 'services' => ['Excel'], 'details' => 'A dashboard'];

    protected function setUp(): void
    {
        parent::setUp();
        config(['sanctum.stateful' => ['localhost:5173'], 'app.admin' => ['email' => 'admin@example.com', 'password' => 'secret-pass']]);
        $this->withHeader('Origin', 'http://localhost:5173');
        $this->travelTo('2027-01-04 00:00:00'); // a Monday, 06:00 in Dhaka
        $this->seed();
    }

    private function book(string $start, array $more = []): \Illuminate\Testing\TestResponse
    {
        return $this->postJson('/api/bookings', $more + self::PERSON + ['via' => 'Zoom', 'start' => $start, 'tz' => 'Europe/London']);
    }

    public function test_quotation_reaches_the_admin_panel_only(): void
    {
        $r = $this->postJson('/api/quotes', self::PERSON + ['when' => 'Flexible', 'use' => 'Sales reporting', 'from' => 'Google Ads'])->assertCreated();
        $this->assertEmpty($r->headers->getCookies());
        $this->getJson('/api/admin/requests')->assertUnauthorized();
        $this->deleteJson('/api/admin/quotes/'.$r['id'])->assertUnauthorized();

        $this->actingAs(User::first());
        $this->getJson('/api/admin/requests')->assertOk()->assertJsonPath('quotes.0.id', $r['id'])->assertJsonPath('quotes.0.when', 'Flexible')->assertJsonPath('quotes.0.status', 'new')->assertJsonPath('quotes.0.from', 'Google Ads');
        $this->patchJson('/api/admin/quotes/'.$r['id'], ['status' => 'replied'])->assertOk()->assertJsonPath('status', 'replied');
        $this->patchJson('/api/admin/quotes/'.$r['id'], ['status' => 'other'])->assertUnprocessable();
        $this->deleteJson('/api/admin/quotes/'.$r['id'])->assertNoContent();
        $this->assertSame(0, QuoteRequest::count());
    }

    public function test_incomplete_requests_are_refused(): void
    {
        $this->postJson('/api/quotes', ['email' => 'wrong'] + self::PERSON)->assertUnprocessable();
        $this->postJson('/api/quotes', ['services' => []] + self::PERSON)->assertUnprocessable();
        $this->postJson('/api/quotes', ['status' => 'closed'] + self::PERSON)->assertCreated();
        $this->assertSame('new', QuoteRequest::sole()->status);
    }

    public function test_requests_are_limited_for_each_visitor(): void
    {
        foreach (range(1, 6) as $i) {
            $this->postJson('/api/quotes', self::PERSON)->assertCreated();
        }
        $this->postJson('/api/quotes', self::PERSON)->assertTooManyRequests();
    }

    public function test_a_time_can_be_booked_once(): void
    {
        $slot = '2027-01-05T04:00:00.000Z'; // 10:00 in Dhaka
        $r = $this->book($slot)->assertCreated()->assertJsonPath('start', $slot)->assertJsonPath('length', 30);
        $this->book($slot)->assertConflict();
        $this->getJson('/api/availability')->assertOk()->assertJsonPath('taken', [[$slot, 30]])->assertDontSee('ana@example.com');

        $this->actingAs(User::first());
        $this->patchJson('/api/admin/bookings/'.$r['id'], ['status' => 'cancelled', 'note' => 'Called'])->assertOk()->assertJsonPath('note', 'Called');
        $this->book($slot)->assertCreated();
        $this->patchJson('/api/admin/bookings/'.$r['id'], ['status' => 'pending'])->assertConflict();
        $this->assertSame('cancelled', Booking::first()->status);
    }

    public function test_only_open_times_can_be_booked(): void
    {
        foreach ([
            '2027-01-05T03:30:00.000Z', // before opening
            '2027-01-05T12:00:00.000Z', // at closing time
            '2027-01-05T04:10:00.000Z', // between two slots
            '2027-01-04T05:00:00.000Z', // too soon
        ] as $time) {
            $this->book($time)->assertConflict();
        }
        $this->travel(2)->minutes();
        foreach (['2027-01-09T05:00:00.000Z', '2027-06-01T05:00:00.000Z'] as $time) { // Saturday, too far ahead
            $this->book($time)->assertConflict();
        }
        $this->book('next monday')->assertUnprocessable();
        $this->assertSame(0, Booking::count());
    }

    public function test_availability_is_managed_by_the_administrator(): void
    {
        $new = ['length' => 60, 'blocked' => ['2027-01-05']] + Availability::DEFAULTS;
        $this->putJson('/api/admin/availability', $new)->assertUnauthorized();
        $this->book('2027-01-06T04:30:00.000Z')->assertCreated();

        $this->actingAs(User::first());
        $this->putJson('/api/admin/availability', ['end' => '09:00'] + $new)->assertUnprocessable();
        $this->putJson('/api/admin/availability', $new)->assertOk()->assertExactJson($new);
        $this->book('2027-01-05T04:00:00.000Z')->assertConflict(); // blocked date
        $this->book('2027-01-06T04:00:00.000Z')->assertConflict(); // would overlap the earlier 30-minute booking
        $this->book('2027-01-06T05:00:00.000Z')->assertCreated()->assertJsonPath('length', 60);
    }

    public function test_requests_are_emailed_when_an_address_is_set(): void
    {
        config(['app.leads_email' => 'office@example.com']);
        $this->postJson('/api/quotes', self::PERSON)->assertCreated();
        $sent = Mail::mailer()->getSymfonyTransport()->messages();
        $this->assertCount(1, $sent);
        $this->assertStringContainsString('New quotation request from Ana Example', $sent[0]->toString());
    }

    public function test_articles_follow_their_service_and_can_be_managed(): void
    {
        $this->actingAs(User::first());
        $c = $this->getJson('/api/admin/content')->json();
        $this->assertCount(count(SiteContent::original()['posts']), $c['posts']);

        $c['services'][array_search('Excel', array_column($c['services'], 'cat'))]['cat'] = 'Spreadsheets';
        $after = $this->putJson('/api/admin/content/services', ['data' => $c['services']])->assertOk()->json('posts');
        $this->assertContains('Spreadsheets', array_column($after, 'svc'));
        $this->assertNotContains('Excel', array_column($after, 'svc'));

        $new = ['t' => 'A new article', 'slug' => '', 'c' => 'Data', 'd' => '2027-01-04', 'svc' => '', 's' => 'Summary', 'body' => 'Text', 'key' => [], 'faq' => []];
        $after = $this->putJson('/api/admin/content/posts', ['data' => [$new, ...$after]])->assertOk()->json('posts');
        $this->assertSame(['a-new-article', '', 'ok'], [$after[0]['slug'], $after[0]['svc'], count(SiteContent::original()['posts']) + 1 === Article::count() ? 'ok' : Article::count()]);
        $this->putJson('/api/admin/content/posts', ['data' => [$new, $new]])->assertUnprocessable();

        $legal = ['privacy' => 'New text'] + $c['legal'];
        $this->putJson('/api/admin/content/legal', ['data' => $legal])->assertOk()->assertJsonPath('legal.privacy', 'New text');
        $this->putJson('/api/admin/content/legal', ['data' => ['terms' => ''] + $legal])->assertUnprocessable();
    }
}
