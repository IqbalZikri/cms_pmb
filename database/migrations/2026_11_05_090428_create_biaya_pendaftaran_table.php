<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    /**
     * Run the migrations.
     */
    public function up(): void
    {
        Schema::create('biaya_pendaftarans', function (Blueprint $table) {
            $table->id();
            $table->foreignId('prodi_id')->constrained()->cascadeOnDelete();
            $table->decimal('tes', 15, 2)->nullable()->default(0);
            $table->decimal('rapor', 15, 2)->nullable()->default(0);
            $table->decimal('beasiswa', 15, 2)->nullable()->default(0);
            $table->decimal('pindahan', 15, 2)->nullable()->default(0);
            $table->decimal('rpl_tk', 15, 2)->nullable()->default(0);
            $table->decimal('rpl_pk', 15, 2)->nullable()->default(0);
            $table->timestamps();
        });
    }

    /**
     * Reverse the migrations.
     */
    public function down(): void
    {
        Schema::dropIfExists('biaya_kuliahs');
    }
};
