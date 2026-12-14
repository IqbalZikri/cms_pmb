<?php

namespace App\Http\Controllers;

use App\Models\BiayaKuliah;
use App\Models\BiayaPendaftaran;
use App\Models\Dpp;
use App\Models\Fakultas;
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
        $biayaPendaftaran = BiayaPendaftaran::with('prodi')->latest()->paginate(10);
        $prodi = Prodi::select('id', 'fakultas_id', 'nm_prodi', 'jenjang')->get();
        $dpp = Dpp::with('fakultas', 'prodi')->latest()->paginate(10);
        $fakultas = Fakultas::with('prodi')->select('id', 'nm_fakultas')->get();
        return Inertia::render('admin/biaya_kuliah/index', [
            'komponenBiaya' => $komponenBiaya,
            'biayaPendaftaran' => $biayaPendaftaran,
            'prodi' => $prodi,
            'dpp' => $dpp,
            'fakultas' => $fakultas,
        ]);
    }

    public function public()
    {
        $komponenBiaya = KomponenBiaya::get();
        $biayaPendaftaran = BiayaPendaftaran::with('prodi')->get();
        $dpp = Dpp::with('fakultas', 'prodi')->get();
        return Inertia::render('public/biaya-kuliah', [
            'komponenBiaya' => $komponenBiaya,
            'biayaPendaftaran' => $biayaPendaftaran,
            'dpp' => $dpp,
        ]);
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
            'pindahan' => 'nullable',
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

    public function storeDpp(Request $request)
    {
        $validated = $request->validate([
            'fakultas_id' => 'required',
            'prodi_id' => 'required',
            'jenis_kelas' => 'required',
            'spp_bulan' => 'required',
            'dana_pengembangan' => 'required',
            'kegiatan' => 'required',
            'kebutuhan' => 'required',
        ], [
            'fakultas_id.required' => 'Pilih salah satu fakultas',
            'prodi_id.required' => 'Pilih salah satu prodi',
            'jenis_kelas.required' => 'Pilih salah satu jenis kelas',
            'spp_bulan.required' => 'Nominal SPP / Bulan wajib diisi',
            'dana_pengembangan.required' => 'Nominal Dana pengembangan wajib diisi',
            'kegiatan.required' => 'Nominal kegiatan wajib diisi',
            'kebutuhan.required' => 'Nominal kebutuhan wajib diisi',
        ]);

        try {
            Dpp::create($validated);

            return back()->with('success', 'Berhasil menambahkan DPP');
        } catch (\Throwable $th) {
            Log::info($th->getMessage());
            return back()->with('error', 'Terjadi Kesalahan');
        }
    }
    public function updateDpp(Request $request, string $id)
    {
        $validated = $request->validate([
            'fakultas_id' => 'required',
            'prodi_id' => 'required',
            'jenis_kelas' => 'required',
            'spp_bulan' => 'required',
            'dana_pengembangan' => 'required',
            'kegiatan' => 'required',
            'kebutuhan' => 'required',
        ], [
            'fakultas_id.required' => 'Pilih salah satu fakultas',
            'prodi_id.required' => 'Pilih salah satu prodi',
            'jenis_kelas.required' => 'Pilih salah satu jenis kelas',
            'spp_bulan.required' => 'Nominal SPP / Bulan wajib diisi',
            'dana_pengembangan.required' => 'Nominal Dana pengembangan wajib diisi',
            'kegiatan.required' => 'Nominal kegiatan wajib diisi',
            'kebutuhan.required' => 'Nominal kebutuhan wajib diisi',
        ]);

        $dpp = Dpp::findOrFail($id);

        try {
            $dpp->update($validated);

            return back()->with('success', 'Berhasil mengupdate menambahkan DPP');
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
    public function destroyKomponenBiaya(string $id)
    {
        try {
            $data = KomponenBiaya::findOrFail($id);
            $data->delete();

            return back()->with('success', 'Berhasil menghapus komponen biaya');
        } catch (\Throwable $th) {
            Log::info($th);
            return back()->with('error', 'Terjadi Kesalahan');
        }
    }

    public function destroyBiayaPendaftaran(string $id)
    {
        try {
            $data = BiayaPendaftaran::findOrFail($id);
            $data->delete();

            return back()->with('success', 'Berhasil menghapus biaya pendaftaran');
        } catch (\Throwable $th) {
            Log::info($th);
            return back()->with('error', 'Terjadi Kesalahan');
        }
    }

    public function destroyDpp(string $id)
    {
        try {
            $data = Dpp::findOrFail($id);
            $data->delete();

            return back()->with('success', 'Berhasil menghapus biaya pendaftaran');
        } catch (\Throwable $th) {
            Log::info($th);
            return back()->with('error', 'Terjadi Kesalahan');
        }
    }
}
