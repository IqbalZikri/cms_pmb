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
        Schema::create('waktu_pendaftarans', function (Blueprint $table) {
            $table->id();
            $table->string('jenjang');

            $table->date('tanggal_mulai_tes')->nullable();
            $table->date('tanggal_berakhir_tes')->nullable();

            $table->date('tanggal_mulai_rapor')->nullable();
            $table->date('tanggal_berakhir_rapor')->nullable();

            $table->date('tanggal_mulai_pindahan')->nullable();
            $table->date('tanggal_berakhir_pindahan')->nullable();

            $table->date('tanggal_mulai_beasiswa')->nullable();
            $table->date('tanggal_berakhir_beasiswa')->nullable();

            $table->date('tanggal_mulai_rpl_tk')->nullable();
            $table->date('tanggal_berakhir_rpl_tk')->nullable();

            $table->date('tanggal_mulai_rpl_pk')->nullable();
            $table->date('tanggal_berakhir_rpl_pk')->nullable();

            $table->timestamps();
        });
    }

    /**
     * Reverse the migrations.
     */
    public function down(): void
    {
        Schema::dropIfExists('waktu_pendaftarans');
    }
};
