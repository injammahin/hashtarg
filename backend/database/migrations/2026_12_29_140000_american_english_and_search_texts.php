<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Support\Facades\DB;

// The website now targets the United States first: American spelling everywhere (except client reviews, which stay word for word),
// and new search titles and descriptions. A text the administrator has changed keeps its wording; only its spelling is updated.
return new class extends Migration
{
    private array $words;
    private array $exact;
    private array $parts;
    private string $pattern;

    public function up(): void
    {
        $d = json_decode(file_get_contents(database_path('data/us-english.json')), true, flags: JSON_THROW_ON_ERROR);
        [$this->words, $this->exact, $this->parts] = [$d['words'], $d['exact'], $d['parts']];
        $keys = array_keys($this->words);
        usort($keys, fn ($a, $b) => strlen($b) <=> strlen($a));
        // Whole words only, never inside web addresses or file names (a hyphen or slash before the word).
        $this->pattern = '~(?<![\w/-])('.implode('|', array_map(fn ($k) => preg_quote($k, '~'), $keys)).')(?!\w)~i';

        foreach (DB::table('page_sections')->get() as $row) {
            DB::table('page_sections')->where('id', $row->id)->update(['data' => json_encode($this->fix(json_decode($row->data, true)), JSON_UNESCAPED_UNICODE | JSON_UNESCAPED_SLASHES)]);
        }
        $this->table('services', ['title', 'heading', 'short_name', 'description', 'about', 'delivery', 'seo_title', 'seo_description'], ['points', 'applications', 'deliverables', 'faq', 'process']);
        $this->table('specialist_pages', ['title', 'heading', 'description', 'about', 'delivery', 'seo_title', 'seo_description'], ['points', 'applications', 'deliverables', 'faq']);
        $this->table('articles', ['title', 'topic', 'summary', 'body', 'image_alt'], ['key_points', 'faq']);
        $this->table('projects', ['title', 'description'], []);
        $this->table('process_steps', ['title', 'description'], []);
        $this->table('company_figures', ['label'], []);
    }

    private function table(string $name, array $texts, array $lists): void
    {
        foreach (DB::table($name)->get() as $row) {
            $set = [];
            foreach ($texts as $c) {
                if (is_string($row->$c) && ($v = $this->fix($row->$c)) !== $row->$c) {
                    $set[$c] = $v;
                }
            }
            foreach ($lists as $c) {
                if (is_string($row->$c) && is_array($l = json_decode($row->$c, true)) && ($v = $this->fix($l)) !== $l) {
                    $set[$c] = json_encode($v, JSON_UNESCAPED_UNICODE | JSON_UNESCAPED_SLASHES);
                }
            }
            if ($set) {
                DB::table($name)->where('id', $row->id)->update($set);
            }
        }
    }

    private function fix(mixed $v): mixed
    {
        if (is_array($v)) {
            return array_map(fn ($x) => $this->fix($x), $v);
        }
        if (! is_string($v) || $v === '') {
            return $v;
        }
        $v = preg_replace_callback($this->pattern, function ($m) {
            $w = $m[0];
            $r = $this->words[mb_strtolower($w)];

            return $w === mb_strtoupper($w) && mb_strlen($w) > 1 ? mb_strtoupper($r) : (ctype_upper($w[0]) ? ucfirst($r) : $r);
        }, $v);

        return $this->exact[$v] ?? strtr($v, $this->parts);
    }

    public function down(): void {}
};
