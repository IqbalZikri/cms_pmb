<?php

namespace Database\Seeders;

use App\Models\Prodi;
use Illuminate\Database\Console\Seeds\WithoutModelEvents;
use Illuminate\Database\Seeder;

class ProdiSeeder extends Seeder
{
    /**
     * Run the database seeds.
     */
    public function run(): void
    {
        $prodi = [
            [
                'fakultas_id' => 1,
                'nm_prodi' => 'Keperawatan',
                'jenjang' => 'S1',
                'akreditasi' => 'Baik',
                'tersedia_reguler_jalur_masuk' => 1,
                'tersedia_rpl_jalur_masuk' => 0,
                'tersedia_reguler_jenis_kelas' => 0,
                'tersedia_hybrid_jenis_kelas' => 0,
            ],
            [
                'fakultas_id' => 1,
                'nm_prodi' => 'Ners',
                'jenjang' => 'Profesi',
                'akreditasi' => 'Baik',
                'tersedia_reguler_jalur_masuk' => 1,
                'tersedia_rpl_jalur_masuk' => 0,
                'tersedia_reguler_jenis_kelas' => 0,
                'tersedia_hybrid_jenis_kelas' => 0,
            ],
            [
                'fakultas_id' => 2,
                'nm_prodi' => 'Informatika',
                'jenjang' => 'S1',
                'akreditasi' => 'Baik Sekali',
                'tersedia_reguler_jalur_masuk' => 1,
                'tersedia_rpl_jalur_masuk' => 0,
                'tersedia_reguler_jenis_kelas' => 0,
                'tersedia_hybrid_jenis_kelas' => 0,
            ],
            [
                'fakultas_id' => 2,
                'nm_prodi' => 'Elektro',
                'jenjang' => 'S1',
                'akreditasi' => 'Baik',
                'tersedia_reguler_jalur_masuk' => 1,
                'tersedia_rpl_jalur_masuk' => 0,
                'tersedia_reguler_jenis_kelas' => 0,
                'tersedia_hybrid_jenis_kelas' => 0,
            ],
            [
                'fakultas_id' => 2,
                'nm_prodi' => 'Robotika dan Kecerdasan Buatan',
                'jenjang' => 'S1',
                'akreditasi' => 'Terdaftar',
                'tersedia_reguler_jalur_masuk' => 1,
                'tersedia_rpl_jalur_masuk' => 0,
                'tersedia_reguler_jenis_kelas' => 0,
                'tersedia_hybrid_jenis_kelas' => 0,
            ],
            [
                'fakultas_id' => 3,
                'nm_prodi' => 'Ekonomi Syariah',
                'jenjang' => 'S1',
                'akreditasi' => 'Baik Sekali',
                'tersedia_reguler_jalur_masuk' => 1,
                'tersedia_rpl_jalur_masuk' => 0,
                'tersedia_reguler_jenis_kelas' => 0,
                'tersedia_hybrid_jenis_kelas' => 0,
            ],
            [
                'fakultas_id' => 3,
                'nm_prodi' => 'Perbankan Syariah',
                'jenjang' => 'S1',
                'akreditasi' => 'Baik Sekali',
                'tersedia_reguler_jalur_masuk' => 1,
                'tersedia_rpl_jalur_masuk' => 0,
                'tersedia_reguler_jenis_kelas' => 0,
                'tersedia_hybrid_jenis_kelas' => 0,
            ],
            [
                'fakultas_id' => 3,
                'nm_prodi' => 'Akuntansi',
                'jenjang' => 'S1',
                'akreditasi' => 'Baik Sekali',
                'tersedia_reguler_jalur_masuk' => 1,
                'tersedia_rpl_jalur_masuk' => 0,
                'tersedia_reguler_jenis_kelas' => 0,
                'tersedia_hybrid_jenis_kelas' => 0,
            ],
            [
                'fakultas_id' => 3,
                'nm_prodi' => 'Bisnis Digital',
                'jenjang' => 'S1',
                'akreditasi' => 'Baik Sekali',
                'tersedia_reguler_jalur_masuk' => 1,
                'tersedia_rpl_jalur_masuk' => 0,
                'tersedia_reguler_jenis_kelas' => 0,
                'tersedia_hybrid_jenis_kelas' => 0,
            ],
            [
                'fakultas_id' => 4,
                'nm_prodi' => 'Pendidikan Agama Islam',
                'jenjang' => 'S1',
                'akreditasi' => 'Baik Sekali',
                'tersedia_reguler_jalur_masuk' => 1,
                'tersedia_rpl_jalur_masuk' => 0,
                'tersedia_reguler_jenis_kelas' => 0,
                'tersedia_hybrid_jenis_kelas' => 0,
            ],
            [
                'fakultas_id' => 4,
                'nm_prodi' => 'Pendidikan Islam Anak Usia Dini',
                'jenjang' => 'S1',
                'akreditasi' => 'Baik Sekali',
                'tersedia_reguler_jalur_masuk' => 1,
                'tersedia_rpl_jalur_masuk' => 0,
                'tersedia_reguler_jenis_kelas' => 0,
                'tersedia_hybrid_jenis_kelas' => 0,
            ],
            [
                'fakultas_id' => 4,
                'nm_prodi' => 'Manajemen Pendidikan Islam',
                'jenjang' => 'S1',
                'akreditasi' => 'Baik ',
                'tersedia_reguler_jalur_masuk' => 1,
                'tersedia_rpl_jalur_masuk' => 0,
                'tersedia_reguler_jenis_kelas' => 0,
                'tersedia_hybrid_jenis_kelas' => 0,
            ],
            [
                'fakultas_id' => 4,
                'nm_prodi' => 'Pendidikan Agama Islam',
                'jenjang' => 'S2',
                'akreditasi' => 'Baik',
                'tersedia_reguler_jalur_masuk' => 1,
                'tersedia_rpl_jalur_masuk' => 0,
                'tersedia_reguler_jenis_kelas' => 0,
                'tersedia_hybrid_jenis_kelas' => 0,
            ],
        ];

        foreach ($prodi as $value) {
            Prodi::create($value);
        }
    }
}
