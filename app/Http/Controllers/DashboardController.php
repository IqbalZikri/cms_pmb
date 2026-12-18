<?php

namespace App\Http\Controllers;

use App\Models\ClickEvent;
use App\Models\Visit;
use Illuminate\Http\Request;
use Inertia\Inertia;

class DashboardController extends Controller
{
    public function index(Request $request)
    {
        $hari = in_array((int) $request->input('days'), [7, 30, 90]) ? (int) $request->input('days') : 30;
        $dari = now()->subDays($hari - 1)->startOfDay();

        $visits = fn() => Visit::where('created_at', '>=', $dari);
        $clicks = fn() => ClickEvent::where('created_at', '>=', $dari);

        return Inertia::render('admin/dashboard', [
            'days' => $hari,
            'stats' => [
                'views' => $visits()->count(),
                'visitors' => $visits()->distinct()->count('visitor_id'),
                'avg_duration' => (int) round($visits()->avg('duration')),
                'clicks' => $clicks()->count(),
            ],
            'daily' => $visits()
                ->selectRaw('DATE(created_at) as tanggal, COUNT(*) as views, COUNT(DISTINCT visitor_id) as visitors')
                ->groupBy('tanggal')->orderBy('tanggal')->get(),
            'top_pages' => $visits()
                ->selectRaw('path, COUNT(*) as views, ROUND(AVG(duration)) as avg_duration')
                ->groupBy('path')->orderByDesc('views')->limit(10)->get(),
            'top_clicks' => $clicks()
                ->selectRaw('label, COUNT(*) as total')
                ->groupBy('label')->orderByDesc('total')->limit(10)->get(),
            'devices' => $visits()
                ->selectRaw('device, COUNT(*) as total')->groupBy('device')->get(),
            'referrers' => $visits()->whereNotNull('referrer')
                ->selectRaw('referrer, COUNT(*) as total')
                ->groupBy('referrer')->orderByDesc('total')->limit(10)->get(),
        ]);
    }
}
