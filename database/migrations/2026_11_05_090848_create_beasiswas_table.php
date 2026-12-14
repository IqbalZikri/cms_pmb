<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    public function up(): void
    {
        // Kelompok beasiswa (Cendekia Berprestasi, Asa Cendekia, dst.)
        Schema::create('kategori_beasiswas', function (Blueprint $table) {
            $table->id();
            $table->string('nama');
            $table->string('slogan')->nullable();
            $table->text('deskripsi')->nullable();
            $table->string('icon')->default('award'); // kunci ikon, lihat lib/beasiswa-icons.tsx
            $table->unsignedInteger('urutan')->default(0);
            $table->boolean('aktif')->default(true);
            $table->timestamps();
        });

        // Program beasiswa di dalam tiap kategori
        Schema::create('program_beasiswas', function (Blueprint $table) {
            $table->id();
            $table->foreignId('kategori_beasiswa_id')
                ->constrained('kategori_beasiswas')
                ->cascadeOnDelete(); // hapus kategori = hapus programnya

            $table->string('nama');
            $table->string('slogan')->nullable();
            $table->text('deskripsi');
            $table->string('icon')->default('graduation-cap');

            // Daftar poin (array of string)
            $table->json('ketentuan_umum')->nullable();
            $table->json('persyaratan')->nullable();
            $table->json('seleksi')->nullable();
            $table->json('keunggulan')->nullable();
            $table->json('mekanisme')->nullable();
            $table->json('catatan')->nullable();

            // Daftar tautan (array of {label, url})
            $table->json('tautan')->nullable();

            $table->text('pembiayaan')->nullable();
            $table->text('pelaksanaan')->nullable();
            $table->text('status_prosedur')->nullable();

            $table->unsignedInteger('urutan')->default(0);
            $table->boolean('aktif')->default(true);
            $table->timestamps();
        });
    }

    public function down(): void
    {
        Schema::dropIfExists('program_beasiswas');
        Schema::dropIfExists('beasiswas');
        Schema::dropIfExists('kategori_beasiswas');
    }
};