<?php

namespace App\Http\Controllers;

use App\Models\PanduanPendaftaran;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Storage;
use Inertia\Inertia;

class PanduanPendaftaranController extends Controller
{
    public function public()
    {
        $panduan = PanduanPendaftaran::latest()->first();

        return Inertia::render('public/panduan', [
            'panduan' => $panduan ? ['url' => $panduan->url] : null,
        ]);
    }
    /**
     * Display a listing of the resource.
     */
    public function index()
    {
        $panduan = PanduanPendaftaran::latest()->first();

        return Inertia::render('admin/panduan-pendaftaran', [
            'panduan' => $panduan ? [
                'id' => $panduan->id,
                'url' => $panduan->url,
                'nama_file' => basename($panduan->file),
                'updated_at' => $panduan->updated_at->translatedFormat('d F Y H:i'),
            ] : null,
        ]);
    }

    public function store(Request $request)
    {
        $request->validate([
            'file' => ['required', 'file', 'mimes:pdf', 'max:10240'], // maks 10 MB
        ]);

        $path = $request->file('file')->store('panduan-pendaftaran', 'public');
        $panduan = PanduanPendaftaran::latest()->first();

        if ($panduan) {
            Storage::disk('public')->delete($panduan->file); // hapus file lama
            $panduan->update(['file' => $path]);
        } else {
            PanduanPendaftaran::create(['file' => $path]);
        }

        return back()->with('success', 'Panduan pendaftaran berhasil disimpan.');
    }

    public function destroy()
    {
        $panduan = PanduanPendaftaran::latest()->first();

        if ($panduan) {
            Storage::disk('public')->delete($panduan->file);
            $panduan->delete();
        }

        return back()->with('success', 'Panduan pendaftaran berhasil dihapus.');
    }
}
