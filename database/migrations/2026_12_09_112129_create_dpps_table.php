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
        Schema::create('dpps', function (Blueprint $table) {
            $table->id();
            $table->foreignId('fakultas_id')->constrained()->cascadeOnDelete();
            $table->foreignId('prodi_id')->constrained()->cascadeOnDelete();
            $table->enum('jenis_kelas',['reguler','hybrid','rpl']);
            $table->decimal('spp_bulan', 15, 2);
            $table->decimal('dana_pengembangan', 15, 2);
            $table->decimal('kegiatan', 15, 2);
            $table->decimal('kebutuhan', 15, 2);
            $table->timestamps();
        });
    }

    /**
     * Reverse the migrations.
     */
    public function down(): void
    {
        Schema::dropIfExists('dpps');
    }
};
