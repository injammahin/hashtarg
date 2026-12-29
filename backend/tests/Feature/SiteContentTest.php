<?php

namespace Tests\Feature;

use App\Models\Project;
use App\Models\Service;
use App\Models\User;
use App\Services\SiteContent;
use Illuminate\Foundation\Testing\RefreshDatabase;
use Illuminate\Http\UploadedFile;
use Illuminate\Support\Facades\Storage;
use Tests\TestCase;

class SiteContentTest extends TestCase
{
    use RefreshDatabase;

    protected function setUp(): void
    {
        parent::setUp();
        config(['sanctum.stateful' => ['localhost:5173']]);
        $this->withHeader('Origin', 'http://localhost:5173');
        config(['app.admin' => ['email' => 'Admin@Example.com', 'password' => 'secret-pass']]);
        $this->seed();
    }

    private function content(): array
    {
        $this->actingAs(User::first()); // the admin view includes scheduled articles

        return $this->getJson('/api/admin/content')->assertOk()->json();
    }

    public function test_scheduled_articles_stay_hidden_until_their_date(): void
    {
        $today = now()->toDateString();
        $public = $this->getJson('/api/content')->assertOk()->json('posts');
        $this->assertNotEmpty($public);
        $this->assertSame([], array_filter($public, fn ($p) => $p['d'] > $today));
        $this->getJson('/api/admin/content')->assertUnauthorized();
        $this->assertCount(count(SiteContent::original()['posts']), $this->content()['posts']);
    }

    private function signIn(): void
    {
        $this->actingAs(User::first());
    }

    private static function plain(mixed $v): mixed
    {
        if (! is_array($v)) {
            return is_numeric($v) ? (float) $v : $v;
        }
        unset($v['id']);
        $v = array_filter(array_map(self::plain(...), $v), fn ($x) => $x !== '' && $x !== null && $x !== false && $x !== []);
        ksort($v);

        return $v;
    }

    public function test_seeded_content_is_identical_to_the_original(): void
    {
        $this->assertEquals(self::plain(SiteContent::original()), self::plain($this->content()));
    }

    public function test_specialist_pages_are_saved_under_their_main_service(): void
    {
        $this->signIn();
        $subs = $this->content()['subs'];
        $this->assertCount(count(SiteContent::original()['subs']), $subs);

        $subs[0]['title'] = 'Investor Deck Design';
        $subs[0]['slug'] = '';
        $this->putJson('/api/admin/content/subs', ['data' => $subs])->assertOk();
        $this->assertSame('investor-deck-design', $this->content()['subs'][0]['slug']);

        $subs[0]['svc'] = 'No such service';
        $this->putJson('/api/admin/content/subs', ['data' => $subs])->assertUnprocessable();
    }

    public function test_public_content_is_light_and_articles_load_one_by_one(): void
    {
        $post = SiteContent::original()['posts'][0];
        $listed = collect($this->getJson('/api/content')->assertOk()->json('posts'))->firstWhere('slug', $post['slug']);
        $this->assertSame('', $listed['body']);
        $this->assertGreaterThan(100, $listed['w']);

        $this->getJson('/api/content/posts/'.$post['slug'])->assertOk()->assertJsonPath('body', $post['body']);
        $this->assertSame($post['body'], collect($this->getJson('/api/content?full=1')->json('posts'))->firstWhere('slug', $post['slug'])['body']);
        $this->getJson('/api/content/posts/no-such-article')->assertNotFound();
    }

    public function test_seeding_again_keeps_edits(): void
    {
        $this->signIn();
        $hero = ['title' => 'New heading'] + $this->content()['hero'];
        $this->putJson('/api/admin/content/hero', ['data' => $hero])->assertOk();
        $this->seed();
        $this->assertSame('New heading', $this->content()['hero']['title']);
        $this->assertSame(1, User::count());
        $this->assertCount(count(SiteContent::original()["work"]), $this->content()['work']);
    }

    public function test_changes_need_a_signed_in_administrator(): void
    {
        $this->putJson('/api/admin/content/hero', ['data' => []])->assertUnauthorized();
        $this->put('/api/admin/content/hero')->assertUnauthorized();
        $this->postJson('/api/admin/uploads')->assertUnauthorized();
    }

    public function test_sign_in_and_out(): void
    {
        $this->postJson('/api/admin/login', ['email' => 'admin@example.com', 'password' => 'wrong'])->assertUnprocessable();
        $this->postJson('/api/admin/login', ['email' => 'nobody@example.com', 'password' => 'secret-pass'])->assertUnprocessable();
        $this->getJson('/api/admin/me')->assertUnauthorized();
        $this->postJson('/api/admin/login', ['email' => 'ADMIN@example.com', 'password' => 'secret-pass'])->assertOk()->assertJsonMissingPath('password');
        $this->getJson('/api/admin/me')->assertOk()->assertJsonPath('email', 'admin@example.com');
        $this->postJson('/api/admin/logout')->assertNoContent();
        $this->app['auth']->forgetGuards();
        $this->getJson('/api/admin/me')->assertUnauthorized();
    }

    public function test_password_can_be_changed(): void
    {
        $this->postJson('/api/admin/login', ['email' => 'admin@example.com', 'password' => 'secret-pass'])->assertOk();
        $new = ['password' => 'a-longer-one', 'password_confirmation' => 'a-longer-one'];
        $this->putJson('/api/admin/password', ['current' => 'wrong'] + $new)->assertUnprocessable();
        $this->putJson('/api/admin/password', ['current' => 'secret-pass', 'password' => 'short', 'password_confirmation' => 'short'])->assertUnprocessable();
        $this->putJson('/api/admin/password', ['current' => 'secret-pass'] + $new)->assertNoContent();
        $this->getJson('/api/admin/me')->assertOk(); // this device stays signed in
        $this->postJson('/api/admin/login', ['email' => 'admin@example.com', 'password' => 'secret-pass'])->assertUnprocessable();
        $this->postJson('/api/admin/login', ['email' => 'admin@example.com', 'password' => 'a-longer-one'])->assertOk();
    }

    public function test_sign_in_attempts_are_limited(): void
    {
        foreach (range(1, 6) as $i) {
            $this->postJson('/api/admin/login', ['email' => 'admin@example.com', 'password' => 'wrong'])->assertUnprocessable();
        }
        $this->postJson('/api/admin/login', ['email' => 'admin@example.com', 'password' => 'secret-pass'])->assertTooManyRequests();
    }

    public function test_projects_can_be_added_edited_moved_and_deleted(): void
    {
        $this->signIn();
        $work = $this->content()['work'];
        [$first, $second] = $work;
        $rest = array_slice($work, 3); // removes the third
        $first['t'] = 'Renamed';
        $new = ['t' => 'New project', 'd' => 'Sales deck', 'c' => 'PowerPoint', 'img' => '/storage/uploads/x.webp'];
        $after = $this->putJson('/api/admin/content/work', ['data' => [$new, $second, $first, ...$rest]])->assertOk()->json('work');

        $this->assertCount(count($work), $after);
        $this->assertSame(['New project', $second['t'], 'Renamed'], array_column(array_slice($after, 0, 3), 't'));
        $this->assertSame($first['id'], $after[2]['id']);
        $this->assertNull(Project::find($work[2]['id']));
    }

    public function test_renaming_a_service_moves_its_projects_along(): void
    {
        $this->signIn();
        $services = $this->content()['services'];
        $before = count(array_filter($this->content()['work'], fn ($w) => $w['c'] === 'Excel'));
        $services[array_search('Excel', array_column($services, 'cat'))]['cat'] = 'Spreadsheets';
        $work = $this->putJson('/api/admin/content/services', ['data' => $services])->assertOk()->json('work');
        $this->assertCount($before, array_filter($work, fn ($w) => $w['c'] === 'Spreadsheets'));
    }

    public function test_services_can_be_added_and_removed_but_not_while_in_use(): void
    {
        $this->signIn();
        $services = $this->content()['services'];
        $new = ['title' => 'Keynote Design', 'cat' => 'Keynote', 'path' => ''] + $services[0];
        unset($new['id']);
        $after = $this->putJson('/api/admin/content/services', ['data' => [...$services, $new]])->assertOk()->json('services');
        $this->assertSame('/keynote-design', end($after)['path']);

        $this->putJson('/api/admin/content/services', ['data' => $services])->assertOk();
        $this->assertSame(count($services), Service::count());
        $used = array_values(array_filter($services, fn ($s) => $s['cat'] !== 'PowerPoint'));
        $this->putJson('/api/admin/content/services', ['data' => $used])->assertUnprocessable();
        $this->assertSame(count($services), Service::count());
    }

    public function test_bad_content_is_refused(): void
    {
        $this->signIn();
        $c = $this->content();
        $bad = function (string $section, callable $edit) use ($c) {
            $data = $c[$section];
            $edit($data);
            $this->putJson("/api/admin/content/$section", ['data' => $data])->assertUnprocessable();
        };
        $bad('work', function (&$d) { $d[0]['t'] = ''; });
        $bad('work', function (&$d) { $d[0]['c'] = 'Nothing'; });
        $bad('work', function (&$d) { $d[0]['img'] = 'data:image/png;base64,AAAA'; });
        $bad('services', function (&$d) { $d[0]['path'] = '/blog'; });
        $bad('services', function (&$d) { $d[2]['cat'] = mb_strtolower($d[1]['cat']); });
        $bad('services', function (&$d) { $d[0]['points'] = []; });
        $bad('services', function (&$d) { $d = []; });
        $bad('steps', function (&$d) { array_pop($d); });
        $bad('site', function (&$d) { $d['x'] = 'javascript:alert(1)'; });
        $bad('home', function (&$d) { $d['flow'] = ['One']; });
        $this->putJson('/api/admin/content/unknown', ['data' => []])->assertNotFound();
        $this->assertEquals($c, $this->content());
    }

    public function test_unknown_texts_are_ignored_and_empty_texts_stay_empty(): void
    {
        $this->signIn();
        $hero = ['t3' => '', 'extra' => 'x'] + $this->content()['hero'];
        $saved = $this->putJson('/api/admin/content/hero', ['data' => $hero])->assertOk()->json('hero');
        $this->assertSame('', $saved['t3']);
        $this->assertArrayNotHasKey('extra', $saved);
    }

    public function test_pictures_are_stored_in_two_sizes(): void
    {
        Storage::fake('public');
        $this->signIn();
        // A one-pixel PNG, so the test does not depend on an image extension of PHP.
        $png = base64_decode('iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAYAAAAfFcSJAAAADUlEQVR42mNk+M9QDwADhgGAWjR9awAAAABJRU5ErkJggg==');
        $file = fn () => UploadedFile::fake()->createWithContent('a.png', $png);
        $url = $this->post('/api/admin/uploads', ['image' => $file(), 'small' => $file()])->assertCreated()->json('url');
        Storage::disk('public')->assertExists([str_replace('/storage/', '', $url), str_replace('/storage/uploads/', 'uploads/s/', $url)]);

        // A real file object: the fake one trusts the file name instead of looking inside.
        file_put_contents($path = tempnam(sys_get_temp_dir(), 'up'), '<?php echo 1;');
        $script = new UploadedFile($path, 'a.png', 'image/png', null, true);
        $this->postJson('/api/admin/uploads', ['image' => $script, 'small' => $file()])->assertUnprocessable();
    }
}
