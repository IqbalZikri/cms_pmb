<?php

namespace Database\Seeders;

use App\Models\Fakultas;
use Illuminate\Database\Console\Seeds\WithoutModelEvents;
use Illuminate\Database\Seeder;

class FakultasSeeder extends Seeder
{
    /**
     * Run the database seeds.
     */
    public function run(): void
    {
        $fakultas = [
            [
                'nm_fakultas' => 'Ilmu Kesehatan',
                'gambar' => null,
                'link_web' => 'https://fik.uca.ac.id/'
            ],
            [
                'nm_fakultas' => 'Teknik dan Ilmu Komputer',
                'gambar' => null,
                'link_web' => 'https://ftikom.uca.ac.id/'
            ],
            [
                'nm_fakultas' => 'Ekonomi dan Bisnis Islam',
                'gambar' => null,
                'link_web' => 'https://febi.uca.ac.id/'
            ],
            [
                'nm_fakultas' => 'Tarbiyah dan Ilmu Keguruan',
                'gambar' => null,
                'link_web' => 'https://ftik.uca.ac.id/'
            ]
        ];

        foreach ($fakultas as $value) {
            Fakultas::create($value);
        }
    }
}
