<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;

class JalurPendaftaran extends Model
{
    protected $fillable = [
        'nm_jalur_pendaftaran',
        'gambar',
        'ketentuan_umum',
        'jadwal_pelaksanaan',
        'prosedur_pendaftaran',
        'ketentuan_seleksi',
        'ketentuan_pembiayaan',
        'status'
    ];

    protected $casts = [
        'ketentuan_umum' => 'array',
        'jadwal_pelaksanaan' => 'array',
        'prosedur_pendaftaran' => 'array',
        'ketentuan_seleksi' => 'array',
        'ketentuan_pembiayaan' => 'array',
    ];
}
