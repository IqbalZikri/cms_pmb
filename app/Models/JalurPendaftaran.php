<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;

class JalurPendaftaran extends Model
{
    protected $fillable = [
        'nm_jalur_pendaftaran',
        'deskripsi',
        'gambar',
        'ketentuan_umum',
        'jadwal_pelaksanaan',
        'prosedur_pendaftaran',
        'ketentuan_seleksi',
        'ketentuan_pembiayaan',
        'status'
    ];
}
