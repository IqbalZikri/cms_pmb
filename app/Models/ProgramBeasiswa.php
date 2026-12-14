<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Relations\BelongsTo;

class ProgramBeasiswa extends Model
{
    protected $fillable = [
        'kategori_beasiswa_id',
        'nama',
        'slogan',
        'deskripsi',
        'icon',
        'ketentuan_umum',
        'persyaratan',
        'seleksi',
        'keunggulan',
        'mekanisme',
        'catatan',
        'tautan',
        'pembiayaan',
        'pelaksanaan',
        'status_prosedur',
        'urutan',
        'aktif',
    ];

    // Kolom JSON otomatis jadi array PHP saat dibaca, dan jadi JSON saat disimpan
    protected $casts = [
        'ketentuan_umum' => 'array',
        'persyaratan'    => 'array',
        'seleksi'        => 'array',
        'keunggulan'     => 'array',
        'mekanisme'      => 'array',
        'catatan'        => 'array',
        'tautan'         => 'array',
        'aktif'          => 'boolean',
    ];

    public function kategori(): BelongsTo
    {
        // Nama kolom FK ditulis eksplisit karena tidak mengikuti default (kategori_id)
        return $this->belongsTo(KategoriBeasiswa::class, 'kategori_beasiswa_id');
    }

    public function scopeAktif($query)
    {
        return $query->where('aktif', true);
    }

    public function scopeUrut($query)
    {
        return $query->orderBy('urutan')->orderBy('id');
    }
}