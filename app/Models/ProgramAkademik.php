<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;

class ProgramAkademik extends Model
{
    protected $fillable = [
        'nm_program',
        'gambar',
        'status'
    ];
}
