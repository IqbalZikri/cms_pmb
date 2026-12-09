<?php

namespace App\Http\Controllers;

use App\Models\Brosur;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Log;
use Illuminate\Support\Facades\Storage;
use Inertia\Inertia;

class BrosurController extends Controller
{
    /**
     * Display a listing of the resource.
     */
    public function index()
    {
        $brosur = Brosur::latest()->paginate(10)->withQueryString();
        return Inertia::render('admin/brosur/index', [
            'brosur' => $brosur
        ]);
    }

    public function public()
    {
        return Inertia::render('public/brosur', [
            'brosur' => Brosur::get()
        ]);
    }

    /**
     * Store a newly created resource in storage.
     */
    public function store(Request $request)
    {
        $validate = $request->validate([
            'nm_brosur' => 'required|string|max:255',
            'singkatan' => 'nullable|string|max:255',
            'gambar' => 'nullable|mimes:png,jpg,jpeg|max:2048',
            'file' => 'required|mimes:pdf|max:2048',
        ]);

        try {
            // file wajib, jadi langsung simpan
            $validate['file'] = $request->file('file')->store('brosur/file', 'public');

            // gambar opsional, simpan hanya jika ada
            if ($request->hasFile('gambar')) {
                $validate['gambar'] = $request->file('gambar')->store('brosur/gambar', 'public');
            } else {
                unset($validate['gambar']);
            }

            Brosur::create($validate);

            return back()->with('success', 'Berhasil menambahkan brosur');
        } catch (\Throwable $th) {
            Log::error($th->getMessage());
            return back()->with('error', 'Terjadi Kesalahan');
        }
    }

    /**
     * Update the specified resource in storage.
     */
    public function update(Request $request, Brosur $brosur)
    {
        $validate = $request->validate([
            'nm_brosur' => 'required|string|max:255',
            'singkatan' => 'nullable|string|max:255',
            'gambar' => 'nullable|mimes:png,jpg,jpeg|max:2048',
            'file' => 'nullable|mimes:pdf|max:2048', // opsional saat update
        ]);

        try {
            // Ganti PDF hanya jika ada file baru
            if ($request->hasFile('file')) {
                if ($brosur->file) {
                    Storage::disk('public')->delete($brosur->file);
                }
                $validate['file'] = $request->file('file')->store('brosur/file', 'public');
            } else {
                unset($validate['file']); // pertahankan file lama
            }

            // Ganti gambar hanya jika ada gambar baru
            if ($request->hasFile('gambar')) {
                if ($brosur->gambar) {
                    Storage::disk('public')->delete($brosur->gambar);
                }
                $validate['gambar'] = $request->file('gambar')->store('brosur/gambar', 'public');
            } else {
                unset($validate['gambar']); // pertahankan gambar lama
            }

            $brosur->update($validate);

            return back()->with('success', 'Berhasil mengubah brosur');
        } catch (\Throwable $th) {
            Log::error($th->getMessage());
            return back()->with('error', 'Terjadi Kesalahan');
        }
    }

    /**
     * Remove the specified resource from storage.
     */
    public function destroy(Brosur $brosur)
    {
        //
    }
}
