<?php

namespace App\Http\Controllers;

use App\Models\BiayaKuliah;
use App\Models\BiayaPendaftaran;
use App\Models\KomponenBiaya;
use App\Models\Prodi;
use Illuminate\Http\Request;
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
            return back()->with('error', 'Terjadi Kesalahan');
        }
    }

    /**
     * Display the specified resource.
     */
    public function show(BiayaKuliah $biayaKuliah)
    {
        //
    }

    /**
     * Show the form for editing the specified resource.
     */
    public function edit(BiayaKuliah $biayaKuliah)
    {
        //
    }

    /**
     * Update the specified resource in storage.
     */
    public function update(Request $request, BiayaKuliah $biayaKuliah)
    {
        //
    }

    /**
     * Remove the specified resource from storage.
     */
    public function destroy(BiayaKuliah $biayaKuliah)
    {
        //
    }
}
