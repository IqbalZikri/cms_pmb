<?php

namespace Database\Seeders;

use Illuminate\Database\Seeder;
use Illuminate\Support\Facades\DB;
use RuntimeException;

class DppSeeder extends Seeder
{
    public function run(): void
    {
        $data = [
            // ==========================================
            // FAKULTAS TARBIYAH DAN ILMU KEGURUAN
            // ==========================================

            [
                'fakultas' => 'Fakultas Tarbiyah dan Ilmu Keguruan',
                'prodi' => ['Pendidikan Agama Islam'],
                'jenis_kelas' => 'reguler',
                'spp_bulan' => 600000,
                'dana_pengembangan' => 6500000,
                'kegiatan' => 1650000,
                'kebutuhan' => 400000,
            ],
            [
                'fakultas' => 'Fakultas Tarbiyah dan Ilmu Keguruan',
                'prodi' => ['Pendidikan Agama Islam'],
                'jenis_kelas' => 'hybrid',
                'spp_bulan' => 650000,
                'dana_pengembangan' => 6500000,
                'kegiatan' => 1650000,
                'kebutuhan' => 400000,
            ],
            [
                'fakultas' => 'Fakultas Tarbiyah dan Ilmu Keguruan',
                'prodi' => ['Pendidikan Agama Islam'],
                'jenis_kelas' => 'rpl',
                'spp_bulan' => 700000,
                'dana_pengembangan' => 6500000,
                'kegiatan' => 2500000,
                'kebutuhan' => 400000,
            ],
            [
                'fakultas' => 'Fakultas Tarbiyah dan Ilmu Keguruan',
                'prodi' => ['Pendidikan Islam Anak Usia Dini'],
                'jenis_kelas' => 'reguler',
                'spp_bulan' => 600000,
                'dana_pengembangan' => 3960000,
                'kegiatan' => 1650000,
                'kebutuhan' => 400000,
            ],
            [
                'fakultas' => 'Fakultas Tarbiyah dan Ilmu Keguruan',
                'prodi' => ['Pendidikan Islam Anak Usia Dini'],
                'jenis_kelas' => 'rpl',
                'spp_bulan' => 700000,
                'dana_pengembangan' => 3960000,
                'kegiatan' => 2500000,
                'kebutuhan' => 400000,
            ],
            [
                'fakultas' => 'Fakultas Tarbiyah dan Ilmu Keguruan',
                'prodi' => ['Manajemen Pendidikan Islam'],
                'jenis_kelas' => 'reguler',
                'spp_bulan' => 300000,
                'dana_pengembangan' => 3960000,
                'kegiatan' => 1650000,
                'kebutuhan' => 400000,
            ],
            [
                'fakultas' => 'Fakultas Tarbiyah dan Ilmu Keguruan',
                'prodi' => ['Manajemen Pendidikan Islam'],
                'jenis_kelas' => 'hybrid',
                'spp_bulan' => 350000,
                'dana_pengembangan' => 3960000,
                'kegiatan' => 1650000,
                'kebutuhan' => 400000,
            ],

            // ==========================================
            // FAKULTAS TEKNIK DAN ILMU KOMPUTER
            // ==========================================

            [
                'fakultas' => 'Fakultas Teknik dan Ilmu Komputer',
                'prodi' => ['Teknik Informatika'],
                'jenis_kelas' => 'reguler',
                'spp_bulan' => 650000,
                'dana_pengembangan' => 6540000,
                'kegiatan' => 1650000,
                'kebutuhan' => 400000,
            ],
            [
                'fakultas' => 'Fakultas Teknik dan Ilmu Komputer',
                'prodi' => ['Teknik Informatika'],
                'jenis_kelas' => 'hybrid',
                'spp_bulan' => 700000,
                'dana_pengembangan' => 6540000,
                'kegiatan' => 1650000,
                'kebutuhan' => 400000,
            ],
            [
                'fakultas' => 'Fakultas Teknik dan Ilmu Komputer',
                'prodi' => ['Teknik Elektro'],
                'jenis_kelas' => 'reguler',
                'spp_bulan' => 650000,
                'dana_pengembangan' => 6540000,
                'kegiatan' => 1650000,
                'kebutuhan' => 400000,
            ],
            [
                'fakultas' => 'Fakultas Teknik dan Ilmu Komputer',
                'prodi' => ['Robotika dan AI'],
                'jenis_kelas' => 'reguler',
                'spp_bulan' => 650000,
                'dana_pengembangan' => 3270000,
                'kegiatan' => 1650000,
                'kebutuhan' => 400000,
            ],

            // ==========================================
            // FAKULTAS ILMU KESEHATAN
            // ==========================================

            [
                'fakultas' => 'Fakultas Ilmu Kesehatan',
                'prodi' => ['S1 Keperawatan', 'Keperawatan'],
                'jenis_kelas' => 'reguler',
                'spp_bulan' => 1250000,
                'dana_pengembangan' => 6500000,
                'kegiatan' => 2125000,
                'kebutuhan' => 400000,
            ],
            [
                'fakultas' => 'Fakultas Ilmu Kesehatan',
                'prodi' => ['S1 Keperawatan', 'Keperawatan'],
                'jenis_kelas' => 'rpl',
                'spp_bulan' => 1250000,
                'dana_pengembangan' => 2000000,
                'kegiatan' => 2175000,
                'kebutuhan' => 0,
            ],
            [
                'fakultas' => 'Fakultas Ilmu Kesehatan',
                'prodi' => ['K3'],
                'jenis_kelas' => 'hybrid',
                'spp_bulan' => 650000,
                'dana_pengembangan' => 2000000,
                'kegiatan' => 1650000,
                'kebutuhan' => 400000,
            ],
            [
                'fakultas' => 'Fakultas Ilmu Kesehatan',
                'prodi' => ['Profesi Ners'],
                'jenis_kelas' => 'reguler',
                'spp_bulan' => 1100000,
                'dana_pengembangan' => 3000000,
                'kegiatan' => 12000000,
                'kebutuhan' => 400000,
            ],

            // ==========================================
            // FAKULTAS EKONOMI DAN BISNIS ISLAM
            // ==========================================

            [
                'fakultas' => 'Fakultas Ekonomi dan Bisnis Islam',
                'prodi' => ['Akuntansi'],
                'jenis_kelas' => 'hybrid',
                'spp_bulan' => 650000,
                'dana_pengembangan' => 6540000,
                'kegiatan' => 1650000,
                'kebutuhan' => 400000,
            ],
            [
                'fakultas' => 'Fakultas Ekonomi dan Bisnis Islam',
                'prodi' => ['Bisnis Digital'],
                'jenis_kelas' => 'reguler',
                'spp_bulan' => 650000,
                'dana_pengembangan' => 6540000,
                'kegiatan' => 1650000,
                'kebutuhan' => 400000,
            ],
            [
                'fakultas' => 'Fakultas Ekonomi dan Bisnis Islam',
                'prodi' => ['Ekonomi Syariah'],
                'jenis_kelas' => 'reguler',
                'spp_bulan' => 650000,
                'dana_pengembangan' => 6540000,
                'kegiatan' => 1650000,
                'kebutuhan' => 400000,
            ],
            [
                'fakultas' => 'Fakultas Ekonomi dan Bisnis Islam',
                'prodi' => ['Ekonomi Syariah'],
                'jenis_kelas' => 'hybrid',
                'spp_bulan' => 700000,
                'dana_pengembangan' => 6540000,
                'kegiatan' => 1650000,
                'kebutuhan' => 400000,
            ],
            [
                'fakultas' => 'Fakultas Ekonomi dan Bisnis Islam',
                'prodi' => ['Perbankan Syariah'],
                'jenis_kelas' => 'reguler',
                'spp_bulan' => 650000,
                'dana_pengembangan' => 6540000,
                'kegiatan' => 1650000,
                'kebutuhan' => 400000,
            ],
            [
                'fakultas' => 'Fakultas Ekonomi dan Bisnis Islam',
                'prodi' => ['Perbankan Syariah'],
                'jenis_kelas' => 'hybrid',
                'spp_bulan' => 700000,
                'dana_pengembangan' => 6540000,
                'kegiatan' => 1650000,
                'kebutuhan' => 400000,
            ],

            // ==========================================
            // PASCASARJANA
            // ==========================================

            [
                'fakultas' => 'Pascasarjana',
                'prodi' => [
                    'Magister Pendidikan Agama Islam',
                    'Pendidikan Agama Islam',
                ],
                'jenis_kelas' => 'reguler',
                'keterangan' => 'Alumni',
                'spp_bulan' => 750000,
                'dana_pengembangan' => 2000000,
                'kegiatan' => 1000000,
                'kebutuhan' => 400000,
            ],
            [
                'fakultas' => 'Pascasarjana',
                'prodi' => [
                    'Magister Pendidikan Agama Islam',
                    'Pendidikan Agama Islam',
                ],
                'jenis_kelas' => 'reguler',
                'keterangan' => 'Umum',
                'spp_bulan' => 800000,
                'dana_pengembangan' => 3500000,
                'kegiatan' => 1000000,
                'kebutuhan' => 400000,
            ],
        ];

        DB::transaction(function () use ($data) {
            foreach ($data as $item) {

                // Cari fakultas berdasarkan nama
                $fakultas = DB::table('fakultas')
                    ->where('nm_fakultas', $item['fakultas'])
                    ->first();

                if (!$fakultas) {
                    throw new RuntimeException(
                        "Fakultas tidak ditemukan: {$item['fakultas']}"
                    );
                }

                // Cari prodi berdasarkan fakultas dan nama prodi
                $prodi = DB::table('prodis')
                    ->where('fakultas_id', $fakultas->id)
                    ->whereIn('nm_prodi', $item['prodi'])
                    ->first();

                if (!$prodi) {
                    throw new RuntimeException(
                        "Program studi tidak ditemukan: "
                        . implode(' / ', $item['prodi'])
                        . " pada fakultas {$item['fakultas']}"
                    );
                }

                $values = [
                    'fakultas_id' => $fakultas->id,
                    'prodi_id' => $prodi->id,
                    'jenis_kelas' => $item['jenis_kelas'],
                    'keterangan' => $item['keterangan'] ?? null,
                    'spp_bulan' => $item['spp_bulan'],
                    'dana_pengembangan' => $item['dana_pengembangan'],
                    'kegiatan' => $item['kegiatan'],
                    'kebutuhan' => $item['kebutuhan'],
                    'updated_at' => now(),
                ];

                DB::table('dpps')->updateOrInsert(
                    [
                        'prodi_id' => $prodi->id,
                        'jenis_kelas' => $item['jenis_kelas'],
                        'keterangan' => $item['keterangan'] ?? null,
                    ],
                    array_merge($values, [
                        'created_at' => now(),
                    ])
                );
            }
        });
    }
}
