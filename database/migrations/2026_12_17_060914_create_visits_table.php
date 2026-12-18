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
        Schema::create('visits', function (Blueprint $t) {
            $t->id();
            $t->uuid('uuid')->unique();      // id satu kali buka halaman
            $t->uuid('visitor_id')->index(); // id pengunjung (tersimpan di browser)
            $t->string('path');
            $t->string('referrer')->nullable();
            $t->string('device', 10)->default('desktop');
            $t->unsignedInteger('duration')->default(0); // detik
            $t->timestamps();
            $t->index('created_at');
        });
    }

    /**
     * Reverse the migrations.
     */
    public function down(): void
    {
        Schema::dropIfExists('visits');
    }
};
