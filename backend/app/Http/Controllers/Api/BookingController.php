<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use App\Models\Availability;
use App\Models\Booking;
use App\Models\QuoteRequest;
use App\Services\Leads;
use Carbon\CarbonImmutable;
use Illuminate\Http\JsonResponse;
use Illuminate\Http\Request;
use Illuminate\Http\Response;
use Illuminate\Support\Facades\DB;
use Illuminate\Validation\Rule;

class BookingController extends Controller
{
    /** Public: working hours, and the occupied times without any client details. */
    public function availability(): JsonResponse
    {
        return response()->json([
            'settings' => Availability::row()->settings(),
            'taken' => Booking::active()->where('end_at', '>', now())->orderBy('start_at')->get(['start_at', 'end_at'])->map(fn ($b) => [$b->start_at->format('Y-m-d\TH:i:s.v\Z'), $b->minutes()]),
        ])->header('Cache-Control', 'no-store');
    }

    /** Public: books a time. The server checks the time again, because it may have been taken in the meantime. */
    public function store(Request $request): JsonResponse
    {
        $d = $request->validate(Leads::rules() + [
            'via' => ['required', Rule::in(['Google Meet', 'Zoom', 'WhatsApp call'])],
            'start' => ['required', 'date_format:Y-m-d\TH:i:s.v\Z'],
            'tz' => ['required', 'string', 'timezone:all_with_bc'],
        ]);

        $booking = $this->alone(function (array $s) use ($d) {
            $start = CarbonImmutable::createFromFormat('Y-m-d\TH:i:s.v\Z', $d['start'], 'UTC');
            $end = $start->addMinutes($s['length']);
            abort_unless($this->open($start, $s) && ! $this->occupied($start, $end), 409, 'This time is no longer available.');

            return Booking::create(['reference' => Leads::reference('HT'), 'status' => 'pending', 'method' => $d['via'], 'start_at' => $start, 'end_at' => $end, 'timezone' => $d['tz']] + Leads::person($d));
        });
        Leads::notify('booking', $booking->present());

        return response()->json($booking->present(), 201);
    }

    /** Admin: everything visitors have sent. */
    public function index(): JsonResponse
    {
        return response()->json([
            'bookings' => Booking::orderBy('id')->get()->map->present(),
            'quotes' => QuoteRequest::orderBy('id')->get()->map->present(),
        ]);
    }

    public function update(Request $request, Booking $booking): JsonResponse
    {
        $d = $request->validate(['status' => ['sometimes', 'required', Rule::in(['pending', 'confirmed', 'completed', 'cancelled'])], 'note' => ['sometimes', 'nullable', 'string', 'max:5000']]);
        $this->alone(function () use ($booking, $d) {
            $booking->refresh();
            if ($booking->status === 'cancelled' && ($d['status'] ?? 'cancelled') !== 'cancelled' && $booking->end_at->isFuture()) {
                abort_if($this->occupied($booking->start_at, $booking->end_at), 409, 'This time has been reserved by another client since the booking was cancelled.');
            }
            $booking->update($d);
        });

        return response()->json($booking->present());
    }

    public function destroy(Booking $booking): Response
    {
        $booking->delete();

        return response()->noContent();
    }

    public function saveAvailability(Request $request): JsonResponse
    {
        $d = $request->validate([
            'days' => ['required', 'array', 'list', 'min:1'], 'days.*' => ['integer', 'between:0,6', 'distinct'],
            'start' => ['required', 'date_format:H:i'], 'end' => ['required', 'date_format:H:i', 'after:start'],
            'length' => ['required', 'integer', 'between:10,240'], 'notice' => ['required', 'integer', 'between:0,720'], 'horizon' => ['required', 'integer', 'between:1,365'],
            'tz' => ['required', 'string', 'timezone:all_with_bc'],
            'blocked' => ['present', 'array', 'list', 'max:1000'], 'blocked.*' => ['date_format:Y-m-d'],
        ]);
        $row = Availability::row();
        $row->update(['data' => $d]);

        return response()->json($row->settings());
    }

    /** One booking at a time, so two visitors can never reserve the same slot. */
    private function alone(callable $work): mixed
    {
        Availability::row();

        return DB::transaction(fn () => $work(Availability::query()->lockForUpdate()->first()->settings()));
    }

    private function occupied($start, $end): bool
    {
        return Booking::active()->where('start_at', '<', $end)->where('end_at', '>', $start)->exists();
    }

    /** Working hours are defined in the time zone of the studio. */
    private function open(CarbonImmutable $start, array $s): bool
    {
        $local = $start->setTimezone($s['tz']);
        $minute = fn (string $t) => (int) substr($t, 0, 2) * 60 + (int) substr($t, 3, 2);
        $at = $local->hour * 60 + $local->minute;

        return $local->second === 0
            && in_array($local->dayOfWeek, array_map('intval', $s['days']), true)
            && ! in_array($local->toDateString(), $s['blocked'], true)
            && $at >= $minute($s['start']) && $at + $s['length'] <= $minute($s['end']) && ($at - $minute($s['start'])) % $s['length'] === 0
            && $start >= now()->addHours($s['notice']) && $start <= now()->addDays($s['horizon']);
    }
}
