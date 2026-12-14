<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;

class Dpp extends Model
{
    protected $fillable = [
        'fakultas_id',
        'prodi_id',
        'jenis_kelas',
        'spp_bulan',
        'dana_pengembangan',
        'kegiatan',
        'kebutuhan',
    ];

    public function fakultas()
    {
        return $this->belongsTo(Fakultas::class);
    }

    public function prodi()
    {
        return $this->belongsTo(Prodi::class);
    }
}
