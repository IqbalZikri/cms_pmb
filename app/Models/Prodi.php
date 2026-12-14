<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;

class Prodi extends Model
{
    protected $fillable = [
        'fakultas_id',
        'nm_prodi',
        'jenjang',
        'akreditasi',
        'tersedia_reguler_jalur_masuk',
        'tersedia_rpl_jalur_masuk',
        'tersedia_reguler_jenis_kelas',
        'tersedia_hybrid_jenis_kelas',
    ];

    public function fakultas()
    {
        return $this->belongsTo(Fakultas::class);
    }
}
