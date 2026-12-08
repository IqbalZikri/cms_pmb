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
            $table->string('tes');
            $table->string('rapor');
            $table->string('pindahan');
            $table->string('beasiswa');
            $table->string('rpl_tk');
            $table->string('rpl_pk');
            $table->date('waktu_mulai');
            $table->date('waktu_berakhir');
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
