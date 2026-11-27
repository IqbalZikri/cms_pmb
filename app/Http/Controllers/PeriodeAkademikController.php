<?php

namespace App\Http\Controllers;

use App\Models\PeriodeAkademik;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Log;
use Inertia\Inertia;

class PeriodeAkademikController extends Controller
{
    /**
     * Display a listing of the resource.
     */
    public function index()
    {
        $datas = PeriodeAkademik::latest()->paginate(10);
        return Inertia::render('admin/periode-akademik', [
            'datas' => $datas
        ]);
    }

    /**
     * Store a newly created resource in storage.
     */
    public function store(Request $request)
    {
        $validated = $request->validate([
            'nm_periode' => 'required',
            'tgl_mulai' => 'required',
            'tgl_akhir' => 'required',
        ], [
            'nm_periode.required' => 'Nama periode wajib diisi',
            'tgl_mulai.required' => 'Tanggal mulai wajib diisi',
            'tgl_akhir.required' => 'Tanggal berakhir wajib diisi',
        ]);

        try {
            PeriodeAkademik::create($validated);

            return back()->with('success', 'Berhasil menambahkan periode akademik baru');
        } catch (\Throwable $th) {
            Log::info($th->getMessage());
            return back()->with('error', 'Terjadi Kesalahan');
        }
    }

    /**
     * Update the specified resource in storage.
     */
    public function update(Request $request, PeriodeAkademik $periodeAkademik)
    {
        $validated = $request->validate([
            'nm_periode' => 'required',
            'tgl_mulai' => 'required',
            'tgl_akhir' => 'required',
        ], [
            'nm_periode.required' => 'Nama periode wajib diisi',
            'tgl_mulai.required' => 'Tanggal mulai wajib diisi',
            'tgl_akhir.required' => 'Tanggal berakhir wajib diisi',
        ]);

        try {
            $periodeAkademik->update($validated);

            return back()->with('success', 'Berhasil mengedit periode akademik baru');
        } catch (\Throwable $th) {
            Log::info($th->getMessage());
            return back()->with('error', 'Terjadi Kesalahan');
        }
    }

    /**
     * Remove the specified resource from storage.
     */
    public function destroy(PeriodeAkademik $periodeAkademik)
    {
        try {
            $periodeAkademik->delete();

            return back()->with('success','Berhasil menghapus periode akademik baru');
        } catch (\Throwable $th) {
            Log::info($th->getMessage());
            return back()->with('error', 'Terjadi Kesalahan');
        }
    }
}
