<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;

class WaktuPendaftaran extends Model
{
    protected $fillable = [
        'jenjang',
        'tes',
        'rapor',
        'pindahan',
        'beasiswa',
        'rpl_tk',
        'rpl_pk',
        'waktu_mulai',
        'waktu_berakhir'
    ];

    protected $casts = [
        'waktu_mulai' => 'date',
        'waktu_berakhir' => 'date'
    ];
}
