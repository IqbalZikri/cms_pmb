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
        Schema::create('waktu_pendaftarans', function (Blueprint $table) {
            $table->id();
            $table->string('jenjang');
            $table->date('tanggal_mulai_tes');
            $table->date('tanggal_berakhir_tes');
            $table->date('tanggal_mulai_rapor');
            $table->date('tanggal_berakhir_rapor');
            $table->date('tanggal_mulai_pindahan');
            $table->date('tanggal_berakhir_pindahan');
            $table->date('tanggal_mulai_beasiswa');
            $table->date('tanggal_berakhir_beasiswa');
            $table->date('tanggal_mulai_rpl_tk');
            $table->date('tanggal_berakhir_rpl_tk');
            $table->date('tanggal_mulai_rpl_pk');
            $table->string('tanggal_berakhir_rpl_pk');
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
