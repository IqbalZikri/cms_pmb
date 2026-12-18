<?php

use App\Http\Controllers\DashboardController;
use App\Http\Controllers\KategoriBeasiswaController;
use App\Http\Controllers\ProgramBeasiswaController;
use App\Http\Controllers\BeasiswaController;
use App\Http\Controllers\BerandaController;
use App\Http\Controllers\BiayaKuliahController;
use App\Http\Controllers\BrosurController;
use App\Http\Controllers\FakultasController;
use App\Http\Controllers\FaqController;
use App\Http\Controllers\JalurPendaftaranController;
use App\Http\Controllers\KontakController;
use App\Http\Controllers\PanduanPendaftaranController;
use App\Http\Controllers\PeriodeAkademikController;
use App\Http\Controllers\ProdiController;
use App\Http\Controllers\ProgramAkademikController;
use App\Http\Controllers\SiteSettingsController;
use App\Http\Controllers\TahapRegistrasiController;
use App\Http\Controllers\TrackingController;
use App\Http\Controllers\WaktuPendaftaranController;
use Illuminate\Support\Facades\Route;

// Route::inertia('/', 'welcome')->name('home');
Route::get('/', [BerandaController::class, 'index'])->name('home');
Route::get('/list_fakultas', [FakultasController::class, 'public'])->name('fakultas.public');
Route::get('/program-sarjana', [ProgramAkademikController::class, 'programSarjanaPage'])->name('programAkademik.programSarjanaPage');
Route::get('/program-magister', [ProgramAkademikController::class, 'programMagisterPage'])->name('programAkademik.programMagisterPage');
Route::get('/program-profesi', [ProgramAkademikController::class, 'programProfesiPage'])->name('programAkademik.programProfesiPage');
Route::get('/program-internasional', [ProgramAkademikController::class, 'programInternasionalPage'])->name('programAkademik.programInternaionalPage');
Route::get('/jalur-pendaftaran', [JalurPendaftaranController::class, 'public'])->name('jalurPendaftaran.public');
Route::get('/biaya_kuliah', [BiayaKuliahController::class, 'public'])->name('biayaKuliah.public');
Route::get('/beasiswa', [ProgramBeasiswaController::class, 'publicBeasiswa'])->name('beasiswa.publicBeasiswa');
Route::get('/panduan', [PanduanPendaftaranController::class, 'public'])->name('panduan.public');
Route::get('/faq', [FaqController::class, 'public'])->name('faq.public');
Route::get('/brosur', [BrosurController::class, 'public'])->name('brosur.public');
Route::get('/kontak', [KontakController::class, 'index'])->name('kontak.public');
Route::post('/track/pageview', [TrackingController::class, 'pageview'])->middleware('throttle:120,1');
Route::post('/track/click', [TrackingController::class, 'click'])->middleware('throttle:120,1');

Route::middleware('auth')->prefix('admin')->name('admin.')->group(function () {
    Route::get('dashboard', [DashboardController::class, 'index'])->name('dashboard');

    Route::resource('program-akademik', ProgramAkademikController::class)->only('index', 'store', 'update', 'destroy');

    Route::resource('fakultas', FakultasController::class)->parameters([
        'fakultas' => 'fakultas'
    ])->only('index', 'store', 'update', 'destroy');

    Route::resource('periode-akademik', PeriodeAkademikController::class);

    Route::get('filter-prodi', [ProdiController::class, 'filterProdi'])->name('prodi.filterProdi');
    Route::resource('prodi', ProdiController::class);

    Route::resource('jalur-pendaftaran', JalurPendaftaranController::class);

    Route::resource('waktu-pendaftaran', WaktuPendaftaranController::class);

    Route::get('biaya_kuliah', [BiayaKuliahController::class, 'index'])->name('biayaKuliah.index');
    Route::post('biaya_kuliah/komponen-biaya', [BiayaKuliahController::class, 'storeKomponenBiaya'])->name('biayaKuliah.storeKomponenBiaya');
    Route::post('biaya_kuliah/biaya-pendaftaran', [BiayaKuliahController::class, 'storeBiayaPendaftaran'])->name('biayaKuliah.storeBiayaPendaftaran');
    Route::post('biaya_kuliah/dpp', [BiayaKuliahController::class, 'storeDpp'])->name('biayaKuliah.storeDpp');
    Route::put('biaya_kuliah/dpp/{id}', [BiayaKuliahController::class, 'updateDpp'])->name('biayaKuliah.updateDpp');
    Route::put('biaya_kuliah/komponen-biaya/{id}', [BiayaKuliahController::class, 'updateKomponenBiaya'])->name('biayaKuliah.updateKomponenBiaya');
    Route::put('biaya_kuliah/biaya-pendaftaran/{id}', [BiayaKuliahController::class, 'updateBiayaPendaftaran'])->name('biayaKuliah.updateBiayaPendaftaran');
    Route::delete('biaya_kuliah/komponen-biaya/{id}', [BiayaKuliahController::class, 'destroyKomponenBiaya'])->name('biayaKuliah.destroyKomponenBiaya');
    Route::delete('biaya_kuliah/biaya-pendaftaran/{id}', [BiayaKuliahController::class, 'destroyBiayaPendaftaran'])->name('biayaKuliah.destroyBiayaPendaftaran');
    Route::delete('biaya_kuliah/dpp/{id}', [BiayaKuliahController::class, 'destroyDpp'])->name('biayaKuliah.destroyDpp');

    // Kategori
    Route::get('kategori', [KategoriBeasiswaController::class, 'index'])->name('kategori.index');
    Route::post('kategori', [KategoriBeasiswaController::class, 'store'])->name('kategori.store');
    Route::put('kategori/{kategori}', [KategoriBeasiswaController::class, 'update'])->name('kategori.update');
    Route::patch('kategori/{kategori}/toggle', [KategoriBeasiswaController::class, 'toggle'])->name('kategori.toggle');
    Route::delete('kategori/{kategori}', [KategoriBeasiswaController::class, 'destroy'])->name('kategori.destroy');

    // Program
    Route::get('program', [ProgramBeasiswaController::class, 'index'])->name('program.index');
    Route::get('program/create', [ProgramBeasiswaController::class, 'create'])->name('program.create');
    Route::post('program', [ProgramBeasiswaController::class, 'store'])->name('program.store');
    Route::get('program/{program}/edit', [ProgramBeasiswaController::class, 'edit'])->name('program.edit');
    Route::put('program/{program}', [ProgramBeasiswaController::class, 'update'])->name('program.update');
    Route::patch('program/{program}/toggle', [ProgramBeasiswaController::class, 'toggle'])->name('program.toggle');
    Route::delete('program/{program}', [ProgramBeasiswaController::class, 'destroy'])->name('program.destroy');

    Route::resource('panduan-pendaftaran', PanduanPendaftaranController::class)->only('index', 'store', 'destroy');
    Route::resource('brosur', BrosurController::class);

    Route::resource('tahap-registrasi', TahapRegistrasiController::class)->only('index', 'store');

    Route::resource('faq', FaqController::class)->only(['index', 'store', 'update', 'destroy']);
    Route::patch('faq/{faq}/toggle', [FaqController::class, 'toggle'])->name('faq.toggle');

    Route::resource('/site-settings', SiteSettingsController::class)->only('index', 'update');
});

require __DIR__ . '/settings.php';
