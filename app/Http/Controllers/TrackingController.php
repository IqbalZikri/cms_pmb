<?php
namespace App\Http\Controllers;

use App\Models\ClickEvent;
use App\Models\Visit;
use Illuminate\Http\Request;

class TrackingController extends Controller
{
    private function diabaikan(Request $r): bool
    {
        // abaikan bot dan admin yang sedang login
        return $r->user() !== null
            || preg_match('/bot|crawl|spider|slurp|headless|facebookexternalhit/i', (string) $r->userAgent());
    }

    public function pageview(Request $r)
    {
        if ($this->diabaikan($r))
            return response()->noContent();

        $d = $r->validate([
            'id' => ['required', 'uuid'],
            'visitor' => ['required', 'uuid'],
            'path' => ['required', 'string', 'max:255'],
            'referrer' => ['nullable', 'string', 'max:255'],
            'duration' => ['required', 'integer', 'min:0'],
        ]);

        $detik = min($d['duration'], 3600); // batasi 1 jam agar data tidak ngawur

        $visit = Visit::firstOrCreate(
            ['uuid' => $d['id']],
            [
                'visitor_id' => $d['visitor'],
                'path' => $d['path'],
                'referrer' => $d['referrer'] ?? null,
                'device' => preg_match('/Mobi|Android|iPhone/i', (string) $r->userAgent())
                    ? 'mobile' : 'desktop',
            ],
        );

        if ($detik > $visit->duration) {
            $visit->update(['duration' => $detik]);
        }

        return response()->noContent();
    }

    public function click(Request $r)
    {
        if ($this->diabaikan($r))
            return response()->noContent();

        $d = $r->validate([
            'label' => ['required', 'string', 'max:100'],
            'path' => ['required', 'string', 'max:255'],
        ]);

        ClickEvent::create($d);

        return response()->noContent();
    }
}