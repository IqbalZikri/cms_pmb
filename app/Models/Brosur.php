<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;

class Brosur extends Model
{
    protected $fillable = [
        'nm_brosur',
        'gambar',
        'file',
    ];

    public function fakultas()
    {
        return $this->belongsTo(Fakultas::class);
    }
}
