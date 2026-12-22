<?php

namespace App\Services;

use Illuminate\Http\Request;
use Illuminate\Support\Facades\Log;
use Illuminate\Support\Facades\Mail;
use Illuminate\Support\Str;
use Throwable;

/** What quotations, enquiries and bookings have in common. */
class Leads
{
    /** @return array<string, array<int, mixed>> */
    public static function rules(): array
    {
        return [
            'name' => ['required', 'string', 'max:120'],
            'email' => ['required', 'string', 'email', 'max:190'],
            'company' => ['nullable', 'string', 'max:160'],
            'phone' => ['nullable', 'string', 'max:60'],
            'services' => ['required', 'array', 'list', 'min:1', 'max:20'],
            'services.*' => ['required', 'string', 'max:60'],
            'details' => ['nullable', 'string', 'max:5000'],
            'from' => ['nullable', 'string', 'max:255'],
            'first' => ['nullable', 'string', 'max:255'],
            'page' => ['nullable', 'string', 'max:255'],
        ];
    }

    /** Columns shared by both tables. */
    public static function person(array $d): array
    {
        return [
            'name' => $d['name'], 'email' => $d['email'], 'company' => $d['company'] ?? null, 'phone' => $d['phone'] ?? null, 'services' => $d['services'],
            'details' => $d['details'] ?? null, 'source' => $d['from'] ?? null, 'first_page' => $d['first'] ?? null, 'sent_from' => $d['page'] ?? null,
        ];
    }

    public static function reference(string $prefix): string
    {
        // Letters and numbers that are not confused with each other when read aloud.
        return $prefix.'-'.collect(range(1, 7))->map(fn () => '23456789ABCDEFGHJKMNPQRSTUVWXYZ'[random_int(0, 30)])->implode('');
    }

    /** Emails the request to LEADS_EMAIL after the visitor has received the answer. A mail problem never loses the request. */
    public static function notify(string $kind, array $data): void
    {
        $to = config('app.leads_email');
        if (! $to) {
            return;
        }
        $text = collect($data)->except(['status', 'note', 'kind'])->filter()->map(fn ($v, $k) => Str::headline($k).': '.(is_array($v) ? implode(', ', $v) : $v))->implode("\n");
        dispatch(function () use ($to, $kind, $data, $text) {
            try {
                Mail::raw($text, fn ($m) => $m->to($to)->replyTo($data['email'], $data['name'])->subject("New $kind from {$data['name']}"));
            } catch (Throwable $e) {
                Log::error('The notification email could not be sent: '.$e->getMessage());
            }
        })->afterResponse();
    }
}
