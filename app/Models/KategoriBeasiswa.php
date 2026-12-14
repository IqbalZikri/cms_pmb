<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Relations\HasMany;

class KategoriBeasiswa extends Model
{
    /**
     * Kunci ikon yang boleh dipilih admin.
     * HARUS sama dengan kunci di resources/js/lib/beasiswa-icons.tsx
     */
    public const ICONS = [
        'award',
        'book-marked',
        'book-open',
        'bike',
        'building',
        'graduation-cap',
        'heart',
        'heart-handshake',
        'landmark',
        'medal',
        'star',
        'users',
        'shield-check',
        'wallet',
    ];

    protected $fillable = ['nama', 'slogan', 'deskripsi', 'icon', 'urutan', 'aktif'];

    protected $casts = ['aktif' => 'boolean'];

    public function programs(): HasMany
    {
        return $this->hasMany(ProgramBeasiswa::class);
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