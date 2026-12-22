<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use App\Models\QuoteRequest;
use App\Services\Leads;
use Illuminate\Http\JsonResponse;
use Illuminate\Http\Request;
use Illuminate\Http\Response;
use Illuminate\Validation\Rule;

class QuoteController extends Controller
{
    /** Public: a quotation request or a short enquiry. */
    public function store(Request $request): JsonResponse
    {
        $d = $request->validate(Leads::rules() + [
            'kind' => ['nullable', Rule::in(['quotation', 'enquiry'])],
            'size' => ['nullable', 'string', 'max:160'], 'ready' => ['nullable', 'string', 'max:160'], 'when' => ['nullable', 'string', 'max:160'],
            'budget' => ['nullable', 'string', 'max:160'], 'use' => ['nullable', 'string', 'max:1000'],
        ]);
        $quote = QuoteRequest::create([
            'reference' => Leads::reference('HQ'), 'kind' => $d['kind'] ?? 'quotation', 'status' => 'new',
            'size' => $d['size'] ?? null, 'ready' => $d['ready'] ?? null, 'deadline' => $d['when'] ?? null, 'budget' => $d['budget'] ?? null, 'purpose' => $d['use'] ?? null,
        ] + Leads::person($d));
        Leads::notify($quote->kind === 'enquiry' ? 'enquiry' : 'quotation request', $quote->present());

        return response()->json(['id' => $quote->reference, 'name' => $quote->name, 'email' => $quote->email], 201);
    }

    public function update(Request $request, QuoteRequest $quote): JsonResponse
    {
        $quote->update($request->validate(['status' => ['required', Rule::in(['new', 'replied', 'closed'])]]));

        return response()->json($quote->present());
    }

    public function destroy(QuoteRequest $quote): Response
    {
        $quote->delete();

        return response()->noContent();
    }
}
