<?php

namespace App\Http\Controllers;

use App\Models\Fakultas;
use App\Models\Prodi;
use App\Models\ProgramAkademik;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Log;
use Illuminate\Support\Facades\Storage;
use Inertia\Inertia;

class ProgramAkademikController extends Controller
{
    public function programSarjanaPage()
    {
        $programSarjana = Prodi::where('jenjang', 'S1')->with('fakultas')->get();
        return Inertia::render('public/program-sarjana', [
            'programSarjana' => $programSarjana
        ]);
    }

    public function programMagisterPage()
    {
        $programMagister = Prodi::where('jenjang', 'S2')->with('fakultas')->get();
        return Inertia::render('public/program-magister', [
            'programMagister' => $programMagister
        ]);
    }

    public function programProfesiPage()
    {
        $programProfesi = Prodi::where('jenjang', 'profesi')->with('fakultas')->get();
        return Inertia::render('public/program-profesi', [
            'programProfesi' => $programProfesi
        ]);
    }

    public function programInternasionalPage()
    {
        return Inertia::render('public/program-internasional');
    }
    /**
     * Display a listing of the resource.
     */
    public function index()
    {
        $datas = ProgramAkademik::latest()->paginate(10);
        return Inertia::render('admin/program-akademik', [
            'datas' => $datas
        ]);
    }

    /**
     * Store a newly created resource in storage.
     */
    public function store(Request $request)
    {
        $validate = $request->validate([
            'nm_program' => 'required',
            'gambar' => 'required|mimes:png,jpg,jpeg|max:2048',
            'status' => 'required',
        ], [
            'nm_program.required' => 'Nama program wajib diisi',
            'gambar.required' => 'Gambar wajib diupload',
            'gambar.mimes' => 'Format gambar tidak didukung, harus berupa format .jpg / .png / .jpeg',
            'gambar.max' => 'Maksimal ukuran file 2MB'
        ]);

        try {
            if ($request->hasFile('gambar')) {
                $validate['gambar'] = $request->file('gambar')->store('fakultas', 'public');
            }

            ProgramAkademik::create($validate);

            return back()->with('success', 'Berhasil menambahkan program akademik');
        } catch (\Throwable $th) {
            Log::info($th->getMessage());
            return back()->with('error', 'Terjadi Kesalahan');
        }
    }

    /**
     * Update the specified resource in storage.
     */
    public function update(Request $request, ProgramAkademik $programAkademik)
    {
        $validate = $request->validate([
            'nm_program' => 'required',
            'gambar' => 'nullable|mimes:png,jpg,jpeg|max:2048',
            'status' => 'required',
        ], [
            'nm_program.required' => 'Nama program wajib diisi',
            'gambar.mimes' => 'Format gambar tidak didukung, harus berupa format .jpg / .png / .jpeg',
            'gambar.max' => 'Maksimal ukuran file 2MB'
        ]);

        try {
            if ($request->hasFile('gambar')) {
                if ($programAkademik->gambar && Storage::disk('public')->exists($programAkademik->gambar)) {
                    Storage::disk('public')->delete($programAkademik->gambar);
                }

                $validate['gambar'] = $request->file('gambar')->store('fakultas', 'public');
            }
            $programAkademik->update($validate);

            return back()->with('success', 'Berhasil mengedit program akademik');
        } catch (\Throwable $th) {
            Log::info($th->getMessage());
            return back()->with('error', 'Terjadi Kesalahan');
        }
    }

    /**
     * Remove the specified resource from storage.
     */
    public function destroy(ProgramAkademik $programAkademik)
    {
        try {
            $programAkademik->delete();
            return back()->with('success', 'Berhasil menghapus program akademik');
        } catch (\Throwable $th) {
            Log::info($th->getMessage());
            return back()->with('error', 'Terjadi Kesalahan');
        }
    }
}
