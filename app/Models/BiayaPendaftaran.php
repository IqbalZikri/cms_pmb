<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;

class BiayaPendaftaran extends Model
{
    protected $fillable = [
        'prodi_id',
        'tes',
        'rapor',
        'beasiswa',
        'pindahan',
        'rpl_tk',
        'rpl_pk',
    ];

    public function prodis()
    {
        return $this->belongsTo(Prodi::class);
    }
}
