<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration {
    /**
     * Run the migrations.
     */
    public function up(): void
    {
        Schema::create('jalur_pendaftarans', function (Blueprint $table) {
            $table->id();
            $table->string('nm_jalur_pendaftaran');
            $table->string('deskripsi');
            $table->string('gambar')->nullable();
            $table->text('ketentuan_umum')->nullable();
            $table->text('jadwal_pelaksanaan')->nullable();
            $table->text('prosedur_pendaftaran')->nullable();
            $table->text('ketentuan_seleksi')->nullable();
            $table->text('ketentuan_pembiayaan')->nullable();
            $table->string('status');
            $table->timestamps();
        });
    }

    /**
     * Reverse the migrations.
     */
    public function down(): void
    {
        Schema::dropIfExists('jalur_pendaftarans');
    }
};
