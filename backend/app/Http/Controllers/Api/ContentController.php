<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use App\Services\SiteContent;
use Illuminate\Http\JsonResponse;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Validator;

class ContentController extends Controller
{
    public function __construct(private SiteContent $content) {}

    /**
     * Everything the public website shows. Articles dated in the future are drafts: they appear on their date.
     * Article texts are left out (w holds the word count for the reading time) and load with each article,
     * which keeps every page light. ?full=1 includes them, for the build step that writes the static pages.
     */
    public function index(Request $request): JsonResponse
    {
        $all = $this->content->all();
        $full = $request->boolean('full');
        // On the left of +, the emptied fields win over the article's own.
        $all['posts'] = array_map(fn ($p) => $full ? $p : ['body' => '', 'key' => [], 'faq' => [], 'w' => $this->words($p)] + $p, $this->published($all['posts']));

        return response()->json($all);
    }

    /** One published article with its full text. */
    public function post(string $slug): JsonResponse
    {
        $post = collect($this->published($this->content->all()['posts']))->firstWhere('slug', $slug);
        abort_unless($post, 404);

        return response()->json($post);
    }

    private function published(array $posts): array
    {
        $today = now()->toDateString();

        return array_values(array_filter($posts, fn ($p) => $p['d'] <= $today));
    }

    private function words(array $p): int
    {
        return count(preg_split('/\s+/', trim(implode(' ', [$p['s'], $p['body'], ...($p['faq'] ?: [])]))));
    }

    /** Everything, scheduled articles included, for the admin panel. */
    public function full(): JsonResponse
    {
        return response()->json($this->content->all())->header('Cache-Control', 'no-store');
    }

    /** Saves one part of the content and returns everything, because a change can affect other parts. */
    public function update(Request $request, string $section): JsonResponse
    {
        abort_unless($this->content->has($section), 404);

        $input = ['data' => $this->content->prepare($section, $request->input('data'))];
        $valid = Validator::make($input, $this->content->rules($section), [
            'data.*.path.not_in' => 'This web address belongs to another page. Please choose a different one.',
            'data.*.path.regex' => 'The service needs a name or a web address.',
            'data.*.cat.exists' => 'This category no longer exists.',
            'data.*.c.exists' => 'This category no longer exists. Please select another one.',
            'data.*.slug.required' => 'The article needs a title or a web address.',
            'data.*.slug.distinct' => 'Two articles have the same web address. Please change one of them.',
            'data.*.svc.exists' => 'This service no longer exists. Please select another one.',
            'data.*.faq.*.regex' => 'Write each question in the form: Question? | Answer',
        ], $this->content->names($section))->validate();

        // The validator can hand list items back in a different order. Their numbers still hold the right one.
        $data = $valid['data'];
        array_is_list($input['data']) && ksort($data);
        $this->content->save($section, $data);

        return $this->full(); // the admin view, scheduled articles included
    }
}
