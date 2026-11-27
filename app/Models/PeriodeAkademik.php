<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;

class PeriodeAkademik extends Model
{
    protected $fillable = [
        'nm_periode',
        'tgl_mulai',
        'tgl_akhir',
    ];

    protected $casts = [
        'tgl_mulai' => 'date:Y-m-d',
        'tgl_akhir' => 'date:Y-m-d',
    ];
}
