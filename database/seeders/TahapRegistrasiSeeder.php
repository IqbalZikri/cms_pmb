<?php

namespace Database\Seeders;

use App\Models\TahapRegistrasi;
use Illuminate\Database\Seeder;

class TahapRegistrasiSeeder extends Seeder
{
    /**
     * Sumber: gambar "Alur Pendaftaran Penerimaan Mahasiswa Baru Umum".
     */
    public function run(): void
    {
        $tahap = [
            [
                'judul' => 'Buat Akun Pendaftaran',
                'deskripsi' => 'Calon mahasiswa membuat akun pendaftaran pada link https://pmb.uca.ac.id, lalu memilih jalur masuk atau jenis pendaftaran.',
            ],
            [
                'judul' => 'Terima Akun dan Password',
                'deskripsi' => 'Calon mahasiswa mendapatkan akun dan password untuk login.',
            ],
            [
                'judul' => 'Bayar Formulir Pendaftaran',
                'deskripsi' => 'Calon mahasiswa membayar formulir pendaftaran ke nomor VA yang tertera pada akun pendaftaran.',
            ],
            [
                'judul' => 'Lengkapi Data Pendaftaran',
                'deskripsi' => 'Calon mahasiswa login untuk mengisi kelengkapan pendaftaran, termasuk data pendidikan dan data lainnya serta pilihan program studi.',
            ],
            [
                'judul' => 'Verifikasi Data dan Dokumen',
                'deskripsi' => 'Petugas PMB memeriksa dan memverifikasi data serta kelengkapan dokumen pendaftaran.',
            ],
            [
                'judul' => 'Pengumuman Hasil Seleksi',
                'deskripsi' => 'PMB menyampaikan pengumuman hasil seleksi kepada calon mahasiswa.',
            ],
            [
                'judul' => 'Pembayaran Registrasi',
                'deskripsi' => 'Calon mahasiswa yang dinyatakan lulus melakukan pembayaran registrasi sesuai ketentuan Universitas.',
            ],
        ];

        // Halaman hanya membaca satu record, jadi kita update record pertama
        // kalau sudah ada, atau buat baru kalau belum.
        $record = TahapRegistrasi::first() ?? new TahapRegistrasi();
        $record->tahap_registrasi = $tahap;
        $record->save();
    }
}