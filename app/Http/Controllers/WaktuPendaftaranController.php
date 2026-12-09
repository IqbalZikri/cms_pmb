<?php

namespace App\Http\Controllers;

use App\Models\WaktuPendaftaran;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Log;
use Inertia\Inertia;

class WaktuPendaftaranController extends Controller
{
    /**
     * Display a listing of the resource.
     */
    public function index()
    {
        $data = WaktuPendaftaran::latest()->paginate(10);
        return Inertia::render('admin/waktu_pendaftaran/index', [
            'data' => $data
        ]);
    }

    /**
     * Show the form for creating a new resource.
     */
    public function create()
    {
        return Inertia::render('admin/waktu_pendaftaran/create');
    }

    /**
     * Store a newly created resource in storage.
     */
    public function store(Request $request)
    {
        $validated = $request->validate([
            'jenjang' => 'required',
            'tanggal_mulai_tes' => 'required',
            'tanggal_berakhir_tes' => 'required',
            'tanggal_mulai_rapor' => 'required',
            'tanggal_berakhir_rapor' => 'required',
            'tanggal_mulai_pindahan' => 'required',
            'tanggal_berakhir_pindahan' => 'required',
            'tanggal_mulai_beasiswa' => 'required',
            'tanggal_berakhir_beasiswa' => 'required',
            'tanggal_mulai_rpl_tk' => 'required',
            'tanggal_berakhir_rpl_tk' => 'required',
            'tanggal_mulai_rpl_pk' => 'required',
            'tanggal_berakhir_rpl_pk' => 'required',
        ]);

        try {
            WaktuPendaftaran::create($validated);

            return to_route('admin.waktu-pendaftaran.index')->with('success', 'Berhasil menambahkan waktu pendaftaran');
        } catch (\Throwable $th) {
            Log::info($th->getMessage());
            return back()->with('error', 'Terjadi Kesalahan');
        }
    }

    /**
     * Display the specified resource.
     */
    public function show(WaktuPendaftaran $waktuPendaftaran)
    {
        //
    }

    /**
     * Show the form for editing the specified resource.
     */
    public function edit(WaktuPendaftaran $waktuPendaftaran)
    {

    }

    /**
     * Update the specified resource in storage.
     */
    public function update(Request $request, WaktuPendaftaran $waktuPendaftaran)
    {
        //
    }

    /**
     * Remove the specified resource from storage.
     */
    public function destroy(WaktuPendaftaran $waktuPendaftaran)
    {
        //
    }
}
