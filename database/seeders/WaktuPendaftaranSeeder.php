<?php

namespace Database\Seeders;

use Illuminate\Database\Seeder;
use Illuminate\Support\Facades\DB;

class WaktuPendaftaranSeeder extends Seeder
{
    public function run(): void
    {
        $data = [
            [
                'jenjang' => 'Sarjana',

                // Jalur Tes
                'tanggal_mulai_tes' => '2026-12-12',
                'tanggal_berakhir_tes' => '2027-08-31',

                // Jalur Rapor
                'tanggal_mulai_rapor' => '2027-01-01',
                'tanggal_berakhir_rapor' => '2027-08-31',

                // Jalur Pindahan
                'tanggal_mulai_pindahan' => '2027-01-01',
                'tanggal_berakhir_pindahan' => '2027-08-31',

                // Jalur Beasiswa
                'tanggal_mulai_beasiswa' => '2027-01-01',
                'tanggal_berakhir_beasiswa' => '2027-08-31',

                // Jalur RPL-TK
                'tanggal_mulai_rpl_tk' => '2026-12-12',
                'tanggal_berakhir_rpl_tk' => '2027-08-31',

                // Jalur RPL-PK
                'tanggal_mulai_rpl_pk' => '2026-12-12',
                'tanggal_berakhir_rpl_pk' => '2027-08-31',
            ],

            [
                'jenjang' => 'Profesi',

                // Jalur Tes
                'tanggal_mulai_tes' => null,
                'tanggal_berakhir_tes' => null,

                // Jalur Rapor
                'tanggal_mulai_rapor' => null,
                'tanggal_berakhir_rapor' => null,

                // Jalur Pindahan
                'tanggal_mulai_pindahan' => '2027-01-01',
                'tanggal_berakhir_pindahan' => '2027-06-30',

                // Jalur Beasiswa
                'tanggal_mulai_beasiswa' => null,
                'tanggal_berakhir_beasiswa' => null,

                // Jalur RPL-TK
                'tanggal_mulai_rpl_tk' => null,
                'tanggal_berakhir_rpl_tk' => null,

                // Jalur RPL-PK
                'tanggal_mulai_rpl_pk' => null,
                'tanggal_berakhir_rpl_pk' => null,
            ],

            [
                'jenjang' => 'Magister',

                // Jalur Tes
                'tanggal_mulai_tes' => '2026-12-12',
                'tanggal_berakhir_tes' => '2027-08-31',

                // Jalur Rapor
                'tanggal_mulai_rapor' => null,
                'tanggal_berakhir_rapor' => null,

                // Jalur Pindahan
                'tanggal_mulai_pindahan' => null,
                'tanggal_berakhir_pindahan' => null,

                // Jalur Beasiswa
                'tanggal_mulai_beasiswa' => '2027-01-01',
                'tanggal_berakhir_beasiswa' => '2027-08-31',

                // Jalur RPL-TK
                'tanggal_mulai_rpl_tk' => null,
                'tanggal_berakhir_rpl_tk' => null,

                // Jalur RPL-PK
                'tanggal_mulai_rpl_pk' => null,
                'tanggal_berakhir_rpl_pk' => null,
            ],
        ];

        foreach ($data as $item) {
            DB::table('waktu_pendaftarans')->updateOrInsert(
                ['jenjang' => $item['jenjang']],
                array_merge($item, [
                    'updated_at' => now(),
                    'created_at' => now(),
                ])
            );
        }
    }
}
