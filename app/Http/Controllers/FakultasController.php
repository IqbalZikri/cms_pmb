<?php

namespace App\Http\Controllers;

use App\Models\Fakultas;
use Illuminate\Http\Request;
use Inertia\Inertia;
use Log;
use Illuminate\Support\Facades\Storage;


class FakultasController extends Controller
{
    public function index()
    {
        $fakultas = Fakultas::latest()->paginate(10);
        return Inertia::render('admin/fakultas/index', [
            'fakultas' => $fakultas
        ]);
    }

    public function public()
    {
        return Inertia::render('public/fakultas', [
            'fakultas' => Fakultas::with('prodis')->get(),
        ]);
    }
    public function store(Request $request)
    {
        $validated = $request->validate([
            'nm_fakultas' => 'required',
            'gambar' => 'nullable|image|mimes:png,jpg,jpeg|max:2048',
            'link_web' => 'required',
        ], [
            'gambar.image' => 'File harus berupa gambar',
            'gambar.mimes' => 'Format yang didukung: png, jpg, jpeg',
            'gambar.max' => 'File maksimal berukuran 2MB',
            'link_web.required' => 'Masukkan Link Web Fakultas',
        ]);

        try {
            if ($request->hasFile('gambar')) {
                $validated['gambar'] = $request->file('gambar')
                    ->store('fakultas', 'public');
            }

            Fakultas::create($validated);

            return back()->with('success', 'Berhasil menambahkan fakultas baru');
        } catch (\Throwable $th) {
            Log::error($th->getMessage());

            return back()->with('error', 'Terjadi kesalahan');
        }
    }

    public function update(Request $request, Fakultas $fakultas)
    {
        $validated = $request->validate([
            'nm_fakultas' => 'required',
            'gambar' => 'nullable|mimes:png,jpg,jpeg|max:2048',
            'link_web' => 'required',
        ], [
            'gambar.mimes' => 'Format yang didukung: png, jpg, jpeg',
            'gambar.max' => 'File maksimal berukuran 2MB',
            'link_web.required' => 'Masukkan Link Web Fakultas',
        ]);

        try {
            if ($request->hasFile('gambar')) {
                // Hapus gambar lama jika ada
                if ($fakultas->gambar && Storage::disk('public')->exists($fakultas->gambar)) {
                    Storage::disk('public')->delete($fakultas->gambar);
                }

                // Simpan gambar baru
                $validated['gambar'] = $request->file('gambar')
                    ->store('fakultas', 'public');
            }

            $fakultas->update($validated);

            return back()->with('success', 'Berhasil mengedit fakultas');
        } catch (\Throwable $th) {
            Log::error($th->getMessage());
            return back()->with('error', 'Terjadi Kesalahan');
        }
    }

    public function destroy(Fakultas $fakultas)
    {
        try {
            $fakultas->delete();
            return back()->with('success', 'Berhasil menghapus fakultas');
        } catch (\Throwable $th) {
            Log::info($th->getMessage());
            return back()->with('error', 'Terjadi Kesalahan');
        }
    }
}
