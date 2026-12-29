<?php

namespace App\Services;

use App\Models\Article;
use App\Models\CompanyFigure;
use App\Models\PageSection;
use App\Models\ProcessStep;
use App\Models\Project;
use App\Models\Review;
use App\Models\Service;
use App\Models\SpecialistPage;
use Illuminate\Support\Facades\DB;
use Illuminate\Support\Str;
use Illuminate\Validation\ValidationException;

/**
 * Reads and writes the website content in the shape the frontend uses.
 *
 * Lists (services, projects …) have their own tables. Everything else is a group of
 * texts for one part of the site and is kept as one row in page_sections.
 */
class SiteContent
{
    /** List name => [model, [name in the API => column]] */
    private const LISTS = [
        'services' => [Service::class, ['path' => 'path', 'icon' => 'icon', 'cat' => 'name', 'title' => 'title', 'heading' => 'heading', 'word' => 'short_name', 'text' => 'description', 'about' => 'about', 'points' => 'points', 'fit' => 'applications', 'deliver' => 'deliverables', 'time' => 'delivery', 'price' => 'price', 'cover' => 'image', 'faq' => 'faq', 'own' => 'separate', 'steps' => 'process', 'seoT' => 'seo_title', 'seoD' => 'seo_description']],
        'subs' => [SpecialistPage::class, ['slug' => 'slug', 'title' => 'title', 'heading' => 'heading', 'text' => 'description', 'about' => 'about', 'points' => 'points', 'fit' => 'applications', 'deliver' => 'deliverables', 'time' => 'delivery', 'price' => 'price', 'cover' => 'image', 'match' => 'keywords', 'reads' => 'articles', 'faq' => 'faq', 'seoT' => 'seo_title', 'seoD' => 'seo_description']], // svc: the main service
        'work' => [Project::class, ['t' => 'title', 'd' => 'description', 'img' => 'image', 'before' => 'before_image']],
        'steps' => [ProcessStep::class, ['icon' => 'icon', 't' => 'title', 'd' => 'description']],
        'stats' => [CompanyFigure::class, ['icon' => 'icon', 'n' => 'value', 's' => 'suffix', 'l' => 'label']],
        'reviews' => [Review::class, ['q' => 'quote', 'r' => 'rating', 'a' => 'client', 'l' => 'country', 'img' => 'image']], // svc: the service the review is about
        'posts' => [Article::class, ['slug' => 'slug', 't' => 'title', 'c' => 'topic', 'd' => 'published_on', 'img' => 'image', 'alt' => 'image_alt', 'art' => 'artwork', 's' => 'summary', 'key' => 'key_points', 'body' => 'body', 'faq' => 'faq']],
    ];

    /** Lists whose items belong to a service => name of that value in the API. */
    private const OF_SERVICE = ['subs' => 'svc', 'work' => 'c', 'posts' => 'svc', 'reviews' => 'svc'];

    /** Addresses that belong to other pages and can never be used by a service. */
    private const RESERVED = ['/services', '/portfolio', '/about', '/book', '/contact', '/get-a-quote', '/blog', '/admin', '/privacy-policy', '/terms-and-conditions', '/api', '/storage', '/assets', '/work', '/photos', '/avatars', '/fonts', '/media'];

    /** The original content, also used by the seeder. */
    public static function original(): array
    {
        static $data;

        return $data ??= json_decode(file_get_contents(database_path('data/content.json')), true, flags: JSON_THROW_ON_ERROR);
    }

    public function has(string $section): bool
    {
        return array_key_exists($section, self::original());
    }

    public function all(): array
    {
        $out = [];
        foreach (self::LISTS as $name => [$model, $map]) {
            $query = $model::query()->orderBy('position')->orderBy('id');
            $link = self::OF_SERVICE[$name] ?? null;
            $out[$name] = ($link ? $query->with('service') : $query)->get()->map(function ($row) use ($link, $map) {
                $item = ['id' => $row->id];
                foreach ($map as $key => $column) {
                    $item[$key] = $column === 'published_on' ? $row->published_on->toDateString() : $row->$column ?? '';
                }

                return $link ? $item + [$link => $row->service?->name ?? ''] : $item;
            })->all();
        }

        return $out + PageSection::pluck('data', 'key')->all();
    }

    /** Fills in what the administrator may leave empty. Runs before validation. */
    public function prepare(string $section, mixed $data): mixed
    {
        [$key, $from, $start] = ['services' => ['path', 'title', '/'], 'posts' => ['slug', 't', ''], 'subs' => ['slug', 'title', '']][$section] ?? [null, null, null];
        if ($key === null || ! is_array($data)) {
            return $data;
        }

        return array_map(function ($s) use ($key, $from, $start) {
            if (! is_array($s)) {
                return $s;
            }
            $own = is_string($s[$key] ?? null) ? trim($s[$key]) : '';
            $s[$key] = $start.Str::slug($own !== '' ? $own : (is_string($s[$from] ?? null) ? $s[$from] : ''));

            return $s;
        }, $data);
    }

    public function rules(string $section): array
    {
        $line = ['required', 'string', 'max:1000'];
        // A picture is a built-in file name or an uploaded file, never the file itself written out as text.
        $image = ['string', 'max:255', 'regex:~^([\w-]+|/[\w./-]+|https?://\S+)$~'];

        return match ($section) {
            'services' => [
                'data' => ['required', 'array', 'list', 'min:1', 'max:20'],
                'data.*.id' => ['nullable', 'integer'],
                'data.*.path' => ['required', 'string', 'max:120', 'regex:~^/[a-z0-9]+(-[a-z0-9]+)*$~', 'distinct', 'not_in:'.implode(',', self::RESERVED)],
                'data.*.icon' => ['required', 'string', 'max:30', 'alpha_dash'],
                'data.*.cat' => ['required', 'string', 'max:40', 'distinct:ignore_case'],
                'data.*.title' => ['required', 'string', 'max:120'],
                'data.*.word' => ['required', 'string', 'max:80'],
                'data.*.text' => ['required', 'string', 'max:1000'],
                'data.*.about' => ['nullable', 'string', 'max:10000'],
                'data.*.heading' => ['nullable', 'string', 'max:120'],
                'data.*.deliver' => ['nullable', 'array', 'list', 'max:12'], 'data.*.deliver.*' => $line,
                'data.*.time' => ['nullable', 'string', 'max:200'],
                'data.*.price' => ['nullable', 'string', 'max:80'],
                'data.*.points' => ['required', 'array', 'list', 'max:12'], 'data.*.points.*' => $line,
                'data.*.fit' => ['required', 'array', 'list', 'max:12'], 'data.*.fit.*' => $line,
                'data.*.cover' => ['required', ...$image],
                'data.*.faq' => ['nullable', 'array', 'list', 'max:20'], 'data.*.faq.*' => [...$line, 'regex:/\S\s*\|\s*\S/'],
                'data.*.own' => ['nullable', 'boolean'],
                'data.*.steps' => ['nullable', 'array', 'list', 'max:8'], 'data.*.steps.*' => [...$line, 'regex:/\S\s*:\s*\S/'],
                'data.*.seoT' => ['nullable', 'string', 'max:160'],
                'data.*.seoD' => ['nullable', 'string', 'max:400'],
            ],
            'subs' => [
                'data' => ['present', 'array', 'list', 'max:60'],
                'data.*.id' => ['nullable', 'integer'],
                'data.*.svc' => ['required', 'string', 'exists:services,name'],
                'data.*.slug' => ['required', 'string', 'max:120', 'regex:~^[a-z0-9]+(-[a-z0-9]+)*$~'],
                'data.*.title' => ['required', 'string', 'max:120'],
                'data.*.heading' => ['nullable', 'string', 'max:160'],
                'data.*.text' => ['required', 'string', 'max:1000'],
                'data.*.about' => ['nullable', 'string', 'max:60000'],
                'data.*.points' => ['required', 'array', 'list', 'max:12'], 'data.*.points.*' => $line,
                'data.*.fit' => ['required', 'array', 'list', 'max:12'], 'data.*.fit.*' => $line,
                'data.*.deliver' => ['nullable', 'array', 'list', 'max:12'], 'data.*.deliver.*' => $line,
                'data.*.time' => ['nullable', 'string', 'max:200'],
                'data.*.price' => ['nullable', 'string', 'max:80'],
                'data.*.cover' => ['nullable', ...$image],
                'data.*.match' => ['nullable', 'string', 'max:255'],
                'data.*.reads' => ['nullable', 'array', 'list', 'max:10'], 'data.*.reads.*' => ['required', 'string', 'max:120'],
                'data.*.faq' => ['nullable', 'array', 'list', 'max:20'], 'data.*.faq.*' => [...$line, 'regex:/\S\s*\|\s*\S/'],
                'data.*.seoT' => ['nullable', 'string', 'max:160'],
                'data.*.seoD' => ['nullable', 'string', 'max:400'],
            ],
            'work' => [
                'data' => ['present', 'array', 'list', 'max:300'],
                'data.*.id' => ['nullable', 'integer'],
                'data.*.t' => ['required', 'string', 'max:120'],
                'data.*.d' => ['required', 'string', 'max:200'],
                'data.*.c' => ['required', 'string', 'exists:services,name'],
                'data.*.img' => ['required', ...$image],
                'data.*.before' => ['nullable', ...$image],
            ],
            'steps' => [
                'data' => ['required', 'array', 'list', 'size:3'],
                'data.*.id' => ['nullable', 'integer'],
                'data.*.icon' => ['required', 'string', 'max:30', 'alpha_dash'],
                'data.*.t' => ['required', 'string', 'max:120'],
                'data.*.d' => ['required', 'string', 'max:600'],
            ],
            'stats' => [
                'data' => ['required', 'array', 'list', 'size:4'],
                'data.*.id' => ['nullable', 'integer'],
                'data.*.icon' => ['required', 'string', 'max:30', 'alpha_dash'],
                'data.*.n' => ['required', 'numeric', 'min:0', 'max:99999999'],
                'data.*.s' => ['nullable', 'string', 'max:10'],
                'data.*.l' => ['required', 'string', 'max:120'],
            ],
            'reviews' => [
                'data' => ['present', 'array', 'list', 'max:200'],
                'data.*.id' => ['nullable', 'integer'],
                'data.*.q' => ['required', 'string', 'max:3000'],
                'data.*.r' => ['required', 'integer', 'between:1,5'],
                'data.*.svc' => ['nullable', 'string', 'exists:services,name'],
                'data.*.a' => ['required', 'string', 'max:80'],
                'data.*.l' => ['nullable', 'string', 'max:80'],
                'data.*.img' => ['nullable', ...$image],
            ],
            'posts' => [
                'data' => ['present', 'array', 'list', 'max:500'],
                'data.*.id' => ['nullable', 'integer'],
                'data.*.t' => ['required', 'string', 'max:160'],
                'data.*.slug' => ['required', 'string', 'max:120', 'regex:~^[a-z0-9]+(-[a-z0-9]+)*$~', 'distinct'],
                'data.*.c' => ['required', 'string', 'max:40'],
                'data.*.d' => ['required', 'date_format:Y-m-d'],
                'data.*.svc' => ['nullable', 'string', 'exists:services,name'],
                'data.*.img' => ['nullable', ...$image],
                'data.*.alt' => ['nullable', 'string', 'max:255'],
                'data.*.art' => ['nullable', 'string', 'max:30', 'alpha_dash'],
                'data.*.s' => ['required', 'string', 'max:400'],
                'data.*.key' => ['nullable', 'array', 'list', 'max:12'], 'data.*.key.*' => $line,
                'data.*.body' => ['required', 'string', 'max:100000'],
                'data.*.faq' => ['nullable', 'array', 'list', 'max:20'], 'data.*.faq.*' => [...$line, 'regex:/\S\s*\|\s*\S/'],
            ],
            default => $this->textRules($section),
        };
    }

    /** Names shown to the administrator when something is missing. */
    public function names(string $section): array
    {
        $names = [
            'services' => ['path' => 'web address', 'icon' => 'icon', 'cat' => 'short label', 'title' => 'service name', 'heading' => 'main heading', 'deliver' => 'list of deliverables', 'time' => 'delivery time', 'price' => 'starting price', 'word' => 'name in the opening section', 'text' => 'description', 'about' => 'about this service', 'points' => 'list of what is included', 'fit' => 'list of typical applications', 'cover' => 'image', 'faq.*' => 'question (written as Question? | Answer)', 'steps.*' => 'process step (written as Title: description)', 'seoT' => 'search title', 'seoD' => 'search description'],
            'subs' => ['svc' => 'main service', 'slug' => 'web address', 'title' => 'page name', 'heading' => 'main heading', 'text' => 'opening text', 'about' => 'page content', 'points' => 'list of what is included', 'fit' => 'list of typical uses', 'deliver' => 'list of deliverables', 'time' => 'delivery time', 'price' => 'starting price', 'cover' => 'image', 'match' => 'project keywords', 'reads' => 'related articles', 'faq.*' => 'question (written as Question? | Answer)', 'seoT' => 'search title', 'seoD' => 'search description'],
            'work' => ['t' => 'project name', 'd' => 'short description', 'c' => 'category', 'img' => 'image', 'before' => 'before image'],
            'steps' => ['icon' => 'icon', 't' => 'step name', 'd' => 'description'],
            'stats' => ['icon' => 'icon', 'n' => 'number', 's' => 'symbol', 'l' => 'label'],
            'reviews' => ['q' => 'review', 'r' => 'star rating', 'a' => 'client name', 'l' => 'country', 'img' => 'photo', 'svc' => 'service'],
            'posts' => ['t' => 'title', 'slug' => 'web address', 'c' => 'topic', 'd' => 'date', 'svc' => 'related service', 'img' => 'cover image', 'alt' => 'image description', 's' => 'summary', 'key' => 'key points', 'body' => 'article text', 'faq.*' => 'question (written as Question? | Answer)'],
        ][$section] ?? [];

        return collect($names)->mapWithKeys(fn ($label, $key) => ["data.*.$key" => $label])->all();
    }

    public function save(string $section, array $data): void
    {
        DB::transaction(fn () => isset(self::LISTS[$section]) ? $this->saveList($section, $data) : $this->saveTexts($section, $data));
    }

    private function textRules(string $section): array
    {
        $special = [
            'site.email' => ['required', 'email'],
            'home.flow' => ['required', 'array', 'list', 'size:3'],
            'legal.updated' => ['required', 'date_format:Y-m-d'],
            'legal.privacy' => ['required', 'string', 'max:100000'],
            'legal.terms' => ['required', 'string', 'max:100000'],
            'about.owner' => ['nullable', 'string', 'max:255', 'not_regex:/^\s*(data|javascript):/i'],
        ] + array_fill_keys(['site.linkedin', 'site.instagram', 'site.facebook', 'site.x'], ['nullable', 'url:http,https', 'max:255']);

        $rules = ['data' => ['required', 'array']];
        foreach (self::original()[$section] as $key => $value) {
            $rules["data.$key"] = $special["$section.$key"] ?? (is_array($value) ? ['present', 'array', 'list', 'max:30'] : ['nullable', 'string', 'max:20000']);
            if (is_array($value)) {
                $rules["data.$key.*"] = ['required', 'string', 'max:2000'];
            }
        }

        return $rules;
    }

    private function saveTexts(string $section, array $data): void
    {
        $row = PageSection::firstOrNew(['key' => $section]);
        // Only known texts are stored. The ones left empty are kept as empty text.
        $known = array_intersect_key($data, self::original()[$section]);
        $row->data = array_map(fn ($v) => $v ?? '', $known) + ($row->data ?? []) + self::original()[$section];
        $row->save();
    }

    /** Makes the table match the list: updates rows that exist, adds new ones, removes the rest and stores the order. */
    private function saveList(string $section, array $items): void
    {
        [$model, $map] = self::LISTS[$section];
        $rows = $model::query()->lockForUpdate()->get()->keyBy('id');
        $link = self::OF_SERVICE[$section] ?? null;
        $services = $link ? Service::pluck('id', 'name') : null;

        $plan = [];
        foreach ($items as $item) {
            $row = $rows->get($item['id'] ?? 0) ?? ($section === 'services' ? $rows->firstWhere('path', $item['path']) : (in_array($section, ['posts', 'subs'], true) ? $rows->firstWhere('slug', $item['slug']) : null));
            // The same row cannot be used twice.
            $plan[] = [$row && ! in_array($row->id, array_column(array_column($plan, 0), 'id'), true) ? $row : new $model, $item];
        }

        $gone = $rows->except(array_filter(array_map(fn ($p) => $p[0]->id, $plan)));
        if ($section === 'services') {
            foreach ($gone as $service) {
                if ($n = $service->projects()->count()) {
                    throw ValidationException::withMessages(['data' => "“{$service->title}” still has $n ".Str::plural('project', $n).' in the portfolio. Move them to another category or delete them first.']);
                }
            }
        }
        $gone->each->delete();

        foreach ($plan as $position => [$row, $item]) {
            foreach ($map as $key => $column) {
                $row->$column = $item[$key] ?? (in_array($key, ['faq', 'key', 'steps', 'deliver', 'reads'], true) ? [] : ($key === 'own' ? false : null));
            }
            if ($services) {
                $row->service_id = $services->first(fn ($id, $name) => mb_strtolower($name) === mb_strtolower($item[$link] ?? ''));
            }
            $row->position = $position;
            $row->save();
        }
    }
}
