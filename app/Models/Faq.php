<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;

class Faq extends Model
{
    public const KATEGORI = ['pendaftaran', 'akademik', 'biaya', 'beasiswa', 'umum'];

    protected $fillable = ['kategori', 'pertanyaan', 'jawaban', 'urutan', 'aktif'];

    protected $casts = ['aktif' => 'boolean'];

    public function scopeAktif($query)
    {
        return $query->where('aktif', true);
    }

    public function scopeUrut($query)
    {
        return $query->orderBy('urutan')->orderBy('id');
    }
}
