<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;
use Illuminate\Support\Facades\Storage;

class PanduanPendaftaran extends Model
{
    protected $fillable = [
        'file'
    ];

    public function getUrlAttribute(): string
    {
        return Storage::disk('public')->url($this->file);
    }
}
