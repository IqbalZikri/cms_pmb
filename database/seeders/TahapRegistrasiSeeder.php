<?php

namespace Database\Seeders;

use App\Models\TahapRegistrasi;
use Illuminate\Database\Console\Seeds\WithoutModelEvents;
use Illuminate\Database\Seeder;

class TahapRegistrasiSeeder extends Seeder
{
    /**
     * Run the database seeds.
     */
    public function run(): void
    {
        $tahapRegistrasi = [
            [
                'nomor' => 1,
                'ta'
            ]
        ];
        TahapRegistrasi::create();
    }
}
