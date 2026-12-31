<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use App\Support\Visitor;
use Carbon\CarbonImmutable;
use Illuminate\Http\Request;
use Illuminate\Support\Collection;
use Illuminate\Support\Facades\DB;

// The website's own visitor log. A visit is a random number kept by the browser tab; no IP address or personal detail is stored.
class VisitorController extends Controller
{
    private const LIVE = 5; // minutes since the last sign of activity

    private const HIDE = ['BD']; // countries that are not counted or shown (the owner works from Bangladesh)

    // Public. k: v = page view, p = time and scroll on the current page, e = an action such as a click on "Get a quote".
    public function track(Request $r)
    {
        $d = $r->json()->all() ?: (json_decode($r->getContent(), true) ?: []);
        $ua = substr((string) $r->userAgent(), 0, 400);
        $visit = (string) ($d['s'] ?? '');
        $path = '/'.ltrim(substr(strtok((string) ($d['p'] ?? '/'), '?#'), 0, 250), '/');
        if (Visitor::bot($ua) || ! preg_match('/^[A-Za-z0-9]{8,32}$/', $visit) || str_starts_with($path, '/admin')) {
            return response()->noContent();
        }
        $now = now();
        switch ($d['k'] ?? '') {
            case 'v':
                if (in_array(Visitor::country($d['tz'] ?? null, $d['l'] ?? null), self::HIDE, true)) {
                    return response()->noContent();
                }
                if (random_int(1, 300) === 1) { // keeps the log to about 13 months
                    DB::table('page_views')->where('created_at', '<', $now->copy()->subDays(400))->delete();
                    DB::table('visit_events')->where('created_at', '<', $now->copy()->subDays(400))->delete();
                }
                $id = DB::table('page_views')->insertGetId([
                    'visit' => $visit, 'path' => $path, 'source' => substr(trim((string) ($d['f'] ?? '')), 0, 120) ?: 'Direct',
                    'country' => Visitor::country($d['tz'] ?? null, $d['l'] ?? null), 'device' => Visitor::device($ua, (int) ($d['w'] ?? 0)),
                    'browser' => Visitor::browser($ua), 'os' => Visitor::os($ua), 'created_at' => $now, 'updated_at' => $now,
                ]);

                return response()->json(['id' => $id]);
            case 'p':
                $row = DB::table('page_views')->where('id', (int) ($d['id'] ?? 0))->where('visit', $visit)->first(['seconds', 'scroll']);
                if ($row) {
                    DB::table('page_views')->where('id', (int) $d['id'])->update([
                        'seconds' => max($row->seconds, min(7200, (int) ($d['sec'] ?? 0))),
                        'scroll' => max($row->scroll, min(100, (int) ($d['sc'] ?? 0))), 'updated_at' => $now,
                    ]);
                }
                break;
            case 'e':
                $name = (string) ($d['n'] ?? '');
                if (preg_match('/^[a-z_]{2,40}$/', $name)) {
                    DB::table('visit_events')->insert(['visit' => $visit, 'path' => $path, 'name' => $name, 'label' => substr((string) ($d['x'] ?? ''), 0, 200) ?: null, 'created_at' => $now]);
                }
                break;
        }

        return response()->noContent();
    }

    // Admin. days: 1 (today), 7, 30 or 90. tz: the admin's time zone, for days and hours.
    public function stats(Request $r)
    {
        $days = in_array((int) $r->query('days'), [1, 7, 30, 90], true) ? (int) $r->query('days') : 7;
        $tz = in_array($r->query('tz'), timezone_identifiers_list(), true) ? $r->query('tz') : config('app.timezone');
        $now = CarbonImmutable::now($tz);
        $from = $days === 1 ? $now->startOfDay() : $now->subDays($days - 1)->startOfDay();
        $before = $days === 1 ? $from->subDay() : $from->subDays($days);
        $cols = ['id', 'visit', 'path', 'source', 'country', 'device', 'browser', 'os', 'seconds', 'scroll', 'created_at', 'updated_at'];
        $shown = fn ($q) => $q->where(fn ($w) => $w->whereNull('country')->orWhereNotIn('country', self::HIDE));
        $views = $shown(DB::table('page_views'))->where('created_at', '>=', $from->utc())->orderBy('id')->get($cols);
        $prev = $shown(DB::table('page_views'))->where('created_at', '>=', $before->utc())->where('created_at', '<', $from->utc())->get(['visit', 'seconds']);
        $events = DB::table('visit_events')->where('created_at', '>=', $from->utc())->orderBy('id')->get()->whereIn('visit', $views->pluck('visit')->unique()->all())->values();
        $visits = $views->groupBy('visit');

        // One point per hour today, otherwise one per day.
        $series = [];
        for ($t = $from; $t < ($days === 1 ? $from->addDay() : $now->endOfDay()); $t = $days === 1 ? $t->addHour() : $t->addDay()) {
            $series[$t->format($days === 1 ? 'H' : 'Y-m-d')] = ['l' => $t->format($days === 1 ? 'H:00' : 'M j'), 'v' => [], 'p' => 0];
        }
        foreach ($views as $v) {
            $k = CarbonImmutable::parse($v->created_at, 'UTC')->setTimezone($tz)->format($days === 1 ? 'H' : 'Y-m-d');
            if (isset($series[$k])) {
                $series[$k]['v'][$v->visit] = 1;
                $series[$k]['p']++;
            }
        }

        $first = $visits->map(fn ($l) => $l->first());
        $pages = $views->groupBy('path')->map(fn ($l, $p) => ['n' => $p, 'v' => $l->count(), 'u' => $l->unique('visit')->count(), 's' => (int) round($l->avg('seconds')), 'sc' => (int) round($l->avg('scroll'))])->sortByDesc('v')->values();
        $exits = $visits->map(fn ($l) => $l->last()->path)->countBy();
        $live = $shown(DB::table('page_views'))->where('updated_at', '>=', now()->subMinutes(self::LIVE))->orderByDesc('updated_at')->get($cols)->unique('visit');
        $liveAll = $live->isEmpty() ? collect() : DB::table('page_views')->whereIn('visit', $live->pluck('visit'))->get(['visit', 'created_at', 'seconds'])->groupBy('visit');
        $ev = $events->groupBy('visit');

        return [
            'days' => $days,
            'now' => $this->sum($views), 'before' => $this->sum($prev),
            'series' => array_values(array_map(fn ($s) => ['l' => $s['l'], 'v' => count($s['v']), 'p' => $s['p']], $series)),
            'pages' => $pages->take(12)->map(fn ($p) => $p + ['x' => $exits[$p['n']] ?? 0]),
            'landing' => $this->rank($first->pluck('path')),
            'exits' => $exits->sortDesc()->take(8)->map(fn ($n, $p) => ['n' => $p, 'v' => $n, 'r' => (int) round($n / max(1, $pages->firstWhere('n', $p)['v'] ?? 1) * 100)])->values(),
            'sources' => $this->rank($first->pluck('source')),
            'countries' => $this->rank($first->pluck('country')->map(fn ($c) => $c ?: '??')),
            'devices' => $this->rank($first->pluck('device')), 'browsers' => $this->rank($first->pluck('browser')), 'systems' => $this->rank($first->pluck('os')),
            'actions' => $this->rank($events->pluck('name')),
            'live' => $live->map(fn ($v) => ['path' => $v->path, 'country' => $v->country, 'device' => $v->device, 'browser' => $v->browser, 'source' => $first[$v->visit]->source ?? $v->source,
                'since' => CarbonImmutable::parse($liveAll[$v->visit]->min('created_at'), 'UTC')->toIso8601String(), 'pages' => $liveAll[$v->visit]->count()])->values(),
            'log' => $visits->sortByDesc(fn ($l) => $l->max('updated_at'))->take(150)->map(fn ($l, $k) => [
                'id' => $k, 'at' => CarbonImmutable::parse($l->first()->created_at, 'UTC')->toIso8601String(), 'secs' => (int) $l->sum('seconds'),
                'country' => $l->first()->country, 'device' => $l->first()->device, 'browser' => $l->first()->browser, 'os' => $l->first()->os, 'source' => $l->first()->source,
                'pages' => $l->map(fn ($v) => ['p' => $v->path, 's' => (int) $v->seconds, 'sc' => (int) $v->scroll])->values(),
                'actions' => ($ev[$k] ?? collect())->map(fn ($e) => ['n' => $e->name, 'x' => $e->label, 'p' => $e->path])->values(),
            ])->values(),
        ];
    }

    // Admin. Removes one visit, for example the owner's own visit from another device.
    public function destroy(string $visit)
    {
        abort_unless(preg_match('/^[A-Za-z0-9]{8,32}$/', $visit), 404);
        DB::table('page_views')->where('visit', $visit)->delete();
        DB::table('visit_events')->where('visit', $visit)->delete();

        return response()->noContent();
    }

    private function sum(Collection $views): array
    {
        $by = $views->groupBy('visit');
        $n = $by->count();

        return ['visits' => $n, 'views' => $views->count(), 'secs' => $n ? (int) round($views->sum('seconds') / $n) : 0,
            'bounce' => $n ? (int) round($by->filter(fn ($l) => $l->count() === 1)->count() / $n * 100) : 0];
    }

    private function rank(Collection $values, int $take = 8): array
    {
        return $values->countBy()->sortDesc()->take($take)->map(fn ($v, $n) => ['n' => (string) $n, 'v' => $v])->values()->all();
    }
}
