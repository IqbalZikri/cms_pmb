<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;

class WaktuPendaftaran extends Model
{
    protected $fillable = [
        'jenjang',
        'tanggal_mulai_tes',
        'tanggal_berakhir_tes',
        'tanggal_mulai_rapor',
        'tanggal_berakhir_rapor',
        'tanggal_mulai_pindahan',
        'tanggal_berakhir_pindahan',
        'tanggal_mulai_beasiswa',
        'tanggal_berakhir_beasiswa',
        'tanggal_mulai_rpl_tk',
        'tanggal_berakhir_rpl_tk',
        'tanggal_mulai_rpl_pk',
        'tanggal_berakhir_rpl_pk',
    ];

    protected $casts = [
        'tanggal_mulai_tes' => 'date',
        'tanggal_berakhir_tes' => 'date',
        'tanggal_mulai_rapor' => 'date',
        'tanggal_berakhir_rapor' => 'date',
        'tanggal_mulai_pindahan' => 'date',
        'tanggal_berakhir_pindahan' => 'date',
        'tanggal_mulai_beasiswa' => 'date',
        'tanggal_berakhir_beasiswa' => 'date',
        'tanggal_mulai_rpl_tk' => 'date',
        'tanggal_berakhir_rpl_tk' => 'date',
        'tanggal_mulai_rpl_pk' => 'date',
        'tanggal_berakhir_rpl_pk' => 'date',
    ];
}
