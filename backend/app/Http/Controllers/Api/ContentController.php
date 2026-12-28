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

    /** Everything the public website shows. Articles dated in the future are drafts: they appear on their date. */
    public function index(): JsonResponse
    {
        $all = $this->content->all();
        $today = now()->toDateString();
        $all['posts'] = array_values(array_filter($all['posts'], fn ($p) => $p['d'] <= $today));

        return response()->json($all);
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
