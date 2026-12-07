<?php

namespace App\Http\Controllers;

use App\Models\BiayaKuliah;
use App\Models\BiayaPendaftaran;
use App\Models\KomponenBiaya;
use App\Models\Prodi;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Log;
use Inertia\Inertia;

class BiayaKuliahController extends Controller
{
    /**
     * Display a listing of the resource.
     */
    public function index()
    {
        $komponenBiaya = KomponenBiaya::latest()->paginate(10);
        $biayaPendaftaran = BiayaPendaftaran::latest()->paginate(10);
        $prodi = Prodi::select('id', 'nm_prodi')->get();
        return Inertia::render('admin/biaya_kuliah/index', [
            'komponenBiaya' => $komponenBiaya,
            'biayaPendaftaran' => $biayaPendaftaran,
            'prodi' => $prodi,
        ]);
    }

    public function public()
    {
        return Inertia::render('public/biaya-kuliah');
    }

    /**
     * Show the form for creating a new resource.
     */
    public function storeKomponenBiaya(Request $request)
    {
        $validated = $request->validate([
            'nm_komponen' => 'required',
            'deskripsi' => 'required'
        ], [
            'nm_komponen.required' => 'Nama komponen wajib diisi',
            'deskripsi.required' => 'Deskripsi wajib diisi'
        ]);

        try {
            KomponenBiaya::create($validated);

            return back()->with('success', 'Berhasil menambahkan komponen biaya');
        } catch (\Throwable $th) {
            Log::info($th->getMessage());
            return back()->with('error', 'Terjadi Kesalahan');
        }
    }

    /**
     * Store a newly created resource in storage.
     */
    public function storeBiayaPendaftaran(Request $request)
    {
        $validated = $request->validate([
            'prodi_id' => 'required',
            'tes' => 'nullable',
            'rapor' => 'nullable',
            'beasiswa' => 'nullable',
            'rpl_tk' => 'nullable',
            'rpl_pk' => 'nullable',
        ], [
            'prodi_id.required' => 'Pilih salah satu prodi',
        ]);

        try {
            BiayaPendaftaran::create($validated);

            return back()->with('success', 'Berhasil menambahkan biaya pendaftaran');
        } catch (\Throwable $th) {
            Log::info($th->getMessage());
            return back()->with('error', 'Terjadi Kesalahan');
        }
    }

    /**
     * Show the form for editing the specified resource.
     */
    public function updateKomponenBiaya(Request $request, string $id)
    {
        $validated = $request->validate([
            'nm_komponen' => 'required',
            'deskripsi' => 'required'
        ], [
            'nm_komponen.required' => 'Nama komponen wajib diisi',
            'deskripsi.required' => 'Deskripsi wajib diisi'
        ]);

        try {
            $data = KomponenBiaya::findOrFail($id);
            $data->update($validated);

            return back()->with('success', 'Berhasil mengedit komponen biaya');
        } catch (\Throwable $th) {
            Log::info($th->getMessage());
            return back()->with('error', 'Terjadi Kesalahan');
        }
    }

    /**
     * Update the specified resource in storage.
     */
    public function updateBiayaPendaftaran(Request $request, string $id)
    {
        $validated = $request->validate([
            'prodi_id' => 'required',
            'tes' => 'nullable',
            'rapor' => 'nullable',
            'beasiswa' => 'nullable',
            'rpl_tk' => 'nullable',
            'rpl_pk' => 'nullable',
        ], [
            'prodi_id.required' => 'Pilih salah satu prodi',
        ]);

        try {
            $data = BiayaPendaftaran::findOrFail($id);
            $data->update($validated);

            return back()->with('success', 'Berhasil mengedit biaya pendaftaran');
        } catch (\Throwable $th) {
            Log::info($th->getMessage());
            return back()->with('error', 'Terjadi Kesalahan');
        }
    }

    /**
     * Remove the specified resource from storage.
     */
    public function destroy(BiayaKuliah $biayaKuliah)
    {
        //
    }
}
