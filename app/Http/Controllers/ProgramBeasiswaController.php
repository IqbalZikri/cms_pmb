<?php

namespace App\Http\Controllers;

use App\Models\KategoriBeasiswa;
use App\Models\ProgramBeasiswa;
use Illuminate\Http\Request;
use Illuminate\Validation\Rule;
use Inertia\Inertia;

class ProgramBeasiswaController extends Controller
{
    /** Kolom yang berisi daftar poin (array of string) */
    private const KOLOM_DAFTAR = [
        'ketentuan_umum',
        'persyaratan',
        'seleksi',
        'keunggulan',
        'mekanisme',
        'catatan',
    ];

    public function publicBeasiswa()
    {
        $kategori = KategoriBeasiswa::aktif()
            ->urut()
            ->with(['programs' => fn($query) => $query->aktif()->urut()])
            ->get()
            // kategori tanpa program aktif tidak perlu ditampilkan
            ->filter(fn($item) => $item->programs->isNotEmpty())
            ->values();

        return Inertia::render('public/beasiswa', [
            'kategori' => $kategori,
        ]);
    }

    public function index()
    {
        return Inertia::render('admin/beasiswa/program/index', [
            'programs' => ProgramBeasiswa::with('kategori:id,nama')
                ->orderBy('kategori_beasiswa_id')
                ->urut()
                ->get(['id', 'kategori_beasiswa_id', 'nama', 'urutan', 'aktif']),
            'kategori' => KategoriBeasiswa::urut()->get(['id', 'nama']),
        ]);
    }

    public function create()
    {
        return Inertia::render('admin/beasiswa/program/form', [
            'program' => null,
            'kategori' => KategoriBeasiswa::urut()->get(['id', 'nama']),
            'icons' => KategoriBeasiswa::ICONS,
        ]);
    }

    public function store(Request $request)
    {
        $data = $this->validated($request);
        $data['urutan'] ??= (ProgramBeasiswa::where('kategori_beasiswa_id', $data['kategori_beasiswa_id'])
            ->max('urutan') ?? 0) + 1;

        ProgramBeasiswa::create($data);

        return to_route('admin.beasiswa.program.index')
            ->with('success', 'Program beasiswa berhasil ditambahkan.');
    }

    public function edit(ProgramBeasiswa $program)
    {
        return Inertia::render('admin/beasiswa/program/form', [
            'program' => $program,
            'kategori' => KategoriBeasiswa::urut()->get(['id', 'nama']),
            'icons' => KategoriBeasiswa::ICONS,
        ]);
    }

    public function update(Request $request, ProgramBeasiswa $program)
    {
        $data = $this->validated($request);
        $data['urutan'] ??= $program->urutan;

        $program->update($data);

        return to_route('admin.beasiswa.program.index')
            ->with('success', 'Program beasiswa berhasil diperbarui.');
    }

    public function toggle(ProgramBeasiswa $program)
    {
        $program->update(['aktif' => !$program->aktif]);

        return back();
    }

    public function destroy(ProgramBeasiswa $program)
    {
        $program->delete();

        return back()->with('success', 'Program beasiswa berhasil dihapus.');
    }

    /**
     * Validasi + bersihkan input: baris kosong pada daftar poin dan tautan dibuang.
     */
    private function validated(Request $request): array
    {
        $rules = [
            'kategori_beasiswa_id' => ['required', 'exists:kategori_beasiswas,id'],
            'nama' => ['required', 'string', 'max:255'],
            'slogan' => ['nullable', 'string', 'max:255'],
            'deskripsi' => ['required', 'string'],
            'icon' => ['required', Rule::in(KategoriBeasiswa::ICONS)],
            'pembiayaan' => ['nullable', 'string'],
            'pelaksanaan' => ['nullable', 'string'],
            'status_prosedur' => ['nullable', 'string'],
            'tautan' => ['nullable', 'array'],
            'tautan.*.label' => ['required_with:tautan.*.url', 'nullable', 'string', 'max:255'],
            'tautan.*.url' => ['required_with:tautan.*.label', 'nullable', 'url', 'max:2048'],
            'urutan' => ['nullable', 'integer', 'min:0'],
            'aktif' => ['boolean'],
        ];

        foreach (self::KOLOM_DAFTAR as $kolom) {
            $rules[$kolom] = ['nullable', 'array'];
            $rules["{$kolom}.*"] = ['nullable', 'string'];
        }

        $data = $request->validate($rules);

        foreach (self::KOLOM_DAFTAR as $kolom) {
            $data[$kolom] = collect($data[$kolom] ?? [])
                ->map(fn($item) => trim((string) $item))
                ->filter()
                ->values()
                ->all();
        }

        $data['tautan'] = collect($data['tautan'] ?? [])
            ->filter(fn($t) => filled($t['label'] ?? null) && filled($t['url'] ?? null))
            ->map(fn($t) => ['label' => trim($t['label']), 'url' => trim($t['url'])])
            ->values()
            ->all();

        return $data;
    }
}