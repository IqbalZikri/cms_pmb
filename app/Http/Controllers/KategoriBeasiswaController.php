<?php

namespace App\Http\Controllers\Admin;

use App\Http\Controllers\Controller;
use App\Models\KategoriBeasiswa;
use Illuminate\Http\Request;
use Illuminate\Validation\Rule;
use Inertia\Inertia;

class KategoriBeasiswaController extends Controller
{
    public function index()
    {
        return Inertia::render('admin/beasiswa/kategori/index', [
            'kategori' => KategoriBeasiswa::withCount('programs')->urut()->get(),
            'icons' => KategoriBeasiswa::ICONS,
        ]);
    }

    public function store(Request $request)
    {
        $data = $request->validate($this->rules());
        $data['urutan'] ??= (KategoriBeasiswa::max('urutan') ?? 0) + 1;

        KategoriBeasiswa::create($data);

        return back()->with('success', 'Kategori beasiswa berhasil ditambahkan.');
    }

    public function update(Request $request, KategoriBeasiswa $kategori)
    {
        $data = $request->validate($this->rules());
        $data['urutan'] ??= $kategori->urutan;

        $kategori->update($data);

        return back()->with('success', 'Kategori beasiswa berhasil diperbarui.');
    }

    public function toggle(KategoriBeasiswa $kategori)
    {
        $kategori->update(['aktif' => !$kategori->aktif]);

        return back();
    }

    public function destroy(KategoriBeasiswa $kategori)
    {
        // Program di dalamnya ikut terhapus (cascadeOnDelete di migration)
        $kategori->delete();

        return back()->with('success', 'Kategori beasiswa berhasil dihapus.');
    }

    private function rules(): array
    {
        return [
            'nama' => ['required', 'string', 'max:255'],
            'slogan' => ['nullable', 'string', 'max:255'],
            'deskripsi' => ['nullable', 'string'],
            'icon' => ['required', Rule::in(KategoriBeasiswa::ICONS)],
            'urutan' => ['nullable', 'integer', 'min:0'],
            'aktif' => ['boolean'],
        ];
    }
}