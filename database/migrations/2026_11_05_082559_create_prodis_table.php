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
        Schema::create('prodis', function (Blueprint $table) {
            $table->id();
            $table->foreignId('fakultas_id')->constrained()->cascadeOnDelete();
            $table->string('nm_prodi');
            $table->enum('jenjang', ['D3', 'S1', 'S2', 'S3', 'Profesi']);
            $table->string('akreditasi');
            $table->boolean('tersedia_reguler_jalur_masuk');
            $table->boolean('tersedia_rpl_jalur_masuk');
            $table->boolean('tersedia_reguler_jenis_kelas');
            $table->boolean('tersedia_hybrid_jenis_kelas');
            $table->timestamps();
        });
    }

    /**
     * Reverse the migrations.
     */
    public function down(): void
    {
        Schema::dropIfExists('prodis');
    }
};
