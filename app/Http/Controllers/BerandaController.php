<?php

namespace App\Http\Controllers;

use App\Models\Beasiswa;
use App\Models\Berita;
use App\Models\Fakultas;
use App\Models\JalurPendaftaran;
use App\Models\ProgramAkademik;
use App\Models\ProgramBeasiswa;
use App\Models\TahapRegistrasi;
use App\Models\WaktuPendaftaran;
use Illuminate\Http\Request;
use Inertia\Inertia;

class BerandaController extends Controller
{
    public function index()
    {
        $programAkademik = ProgramAkademik::get();
        $jalurPendaftaran = JalurPendaftaran::get();
        $fakultas = Fakultas::get();
        $tahapRegistrasi = TahapRegistrasi::first();
        $beasiswa = ProgramBeasiswa::get();
        $waktuPendaftaran = WaktuPendaftaran::get();

        return Inertia::render('public/beranda', [
            'programAkademik' => $programAkademik,
            'jalurPendaftaran' => $jalurPendaftaran,
            'fakultas' => $fakultas,
            'tahapRegistrasi' => $tahapRegistrasi,
            'beasiswa' => $beasiswa,
            'waktuPendaftaran' => $waktuPendaftaran,
        ]);
    }
}
