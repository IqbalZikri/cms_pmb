<?php

namespace App\Http\Controllers;

use App\Models\Beasiswa;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Log;
use Inertia\Inertia;

class BeasiswaController extends Controller
{
    /**
     * Display a listing of the resource.
     */
    public function index()
    {
        $datas = Beasiswa::latest()->paginate();
        return Inertia::render('admin/beasiswa/index', [
            'datas' => $datas
        ]);
    }

    public function public()
    {
        return Inertia::render('public/beasiswa');
    }

    /**
     * Show the form for creating a new resource.
     */
    public function create()
    {
        return Inertia::render('admin/beasiswa/create');
    }

    /**
     * Store a newly created resource in storage.
     */
    public function store(Request $request)
    {
        $validated = $request->validate([
            'nm_beasiswa' => 'required',
            'nm_kategori' => 'required',
            'deskripsi' => 'required'
        ], [
            'nm_beasiswa.required' => 'Nama beasiswa wajib diisi',
            'nm_kategori.required' => 'Nama kategori beasiswa wajib diisi',
            'deskripsi.required' => 'Deskripsi beasiswa wajib diisi'
        ]);

        try {
            Beasiswa::create($validated);

            return to_route('admin.beasiswa.index')->with('success', 'Berhasil menambahkan data beasiswa');
        } catch (\Throwable $th) {
            Log::info($th->getMessage());
            return back()->with('error', 'Terjadi Kesalahan');
        }
    }

    /**
     * Display the specified resource.
     */
    public function show(Beasiswa $beasiswa)
    {
        return Inertia::render('admin/beasiswa/show', [
            'beasiswa' => $beasiswa
        ]);
    }

    /**
     * Show the form for editing the specified resource.
     */
    public function edit(Beasiswa $beasiswa)
    {
        return Inertia::render('admin/beasiswa/edit', [
            'beasiswa' => $beasiswa
        ]);
    }

    /**
     * Update the specified resource in storage.
     */
    public function update(Request $request, Beasiswa $beasiswa)
    {
        $validated = $request->validate([
            'nm_beasiswa' => 'required',
            'nm_kategori' => 'required',
            'deskripsi' => 'required'
        ], [
            'nm_beasiswa.required' => 'Nama beasiswa wajib diisi',
            'nm_kategori.required' => 'Nama kategori beasiswa wajib diisi',
            'deskripsi.required' => 'Deskripsi beasiswa wajib diisi'
        ]);

        try {
            $beasiswa->update($validated);

            return to_route('admin.beasiswa.index')->with('success', 'Berhasil mengedit data beasiswa');
        } catch (\Throwable $th) {
            Log::info($th->getMessage());
            return back()->with('error', 'Terjadi Kesalahan');
        }
    }

    /**
     * Remove the specified resource from storage.
     */
    public function destroy(Beasiswa $beasiswa)
    {
        try {
            $beasiswa->delete();

            return to_route('admin.beasiswa.index')->with('success', 'Berhasil menghapus data beasiswa');
        } catch (\Throwable $th) {
            Log::info($th->getMessage());
            return back()->with('error', 'Terjadi Kesalahan');
        }
    }
}
