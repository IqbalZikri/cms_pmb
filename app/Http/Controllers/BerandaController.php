<?php

namespace App\Http\Controllers;

use App\Models\Beasiswa;
use App\Models\Berita;
use App\Models\Fakultas;
use App\Models\JalurPendaftaran;
use App\Models\ProgramAkademik;
use App\Models\TahapRegistrasi;
use Illuminate\Http\Request;
use Inertia\Inertia;

class BerandaController extends Controller
{
    public function index()
    {
        $programAkademik = ProgramAkademik::get();
        $jalurPendaftaran = JalurPendaftaran::get();
        $fakultas = Fakultas::get();
        $berita = Berita::latest()->with('kategori')->get();
        $tahapRegistrasi = TahapRegistrasi::first();
        $beasiswa = Beasiswa::get();

        return Inertia::render('public/beranda', [
            'programAkademik' => $programAkademik,
            'jalurPendaftaran' => $jalurPendaftaran,
            'fakultas' => $fakultas,
            'berita' => $berita,
            'tahapRegistrasi' => $tahapRegistrasi,
            'beasiswa' => $beasiswa,
        ]);
    }
}
