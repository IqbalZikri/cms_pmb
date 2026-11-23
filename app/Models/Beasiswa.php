<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;

class Beasiswa extends Model
{
    protected $fillable = [
        'nm_beasiswa',
        'nm_kategori',
        'deskripsi'
    ];
}
