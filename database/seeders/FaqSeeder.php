<?php

namespace Database\Seeders;

use Illuminate\Database\Console\Seeds\WithoutModelEvents;
use Illuminate\Database\Seeder;

class FaqSeeder extends Seeder
{
    /**
     * Run the database seeds.
     */
    public function run(): void
    {
        $data = [
            ['pendaftaran', 'Bagaimana cara mendaftar sebagai mahasiswa baru?', 'Calon mahasiswa dapat memulai pendaftaran melalui halaman PMB. ...'],
            ['pendaftaran', 'Kapan pendaftaran mahasiswa baru dibuka?', 'Jadwal penerimaan mahasiswa baru mengikuti kalender PMB ...'],
            ['akademik', 'Program studi apa saja yang tersedia?', 'Informasi mengenai program studi ...'],
            
        ];

        foreach ($data as $i => [$kategori, $pertanyaan, $jawaban]) {
            \App\Models\Faq::create([
                'kategori' => $kategori,
                'pertanyaan' => $pertanyaan,
                'jawaban' => $jawaban,
                'urutan' => $i + 1,
            ]);
        }
        //         const daftarFaq = [
//     {
//         id: 1,
//         kategori: 'pendaftaran',
//         pertanyaan: 'Bagaimana cara mendaftar sebagai mahasiswa baru?',
//         jawaban:
//             'Calon mahasiswa dapat memulai pendaftaran melalui halaman PMB. Ikuti petunjuk yang tersedia, lengkapi informasi diri, pilih program studi, dan ikuti tahapan pendaftaran sesuai ketentuan kampus.',
//     },
//     {
//         id: 2,
//         kategori: 'pendaftaran',
//         pertanyaan: 'Kapan pendaftaran mahasiswa baru dibuka?',
//         jawaban:
//             'Jadwal penerimaan mahasiswa baru mengikuti kalender PMB yang ditetapkan kampus. Pantau halaman informasi PMB untuk mengetahui periode pendaftaran dan pengumuman terbaru.',
//     },
//     {
//         id: 3,
//         kategori: 'pendaftaran',
//         pertanyaan: 'Apa saja persyaratan untuk mendaftar?',
//         jawaban:
//             'Persyaratan umumnya mencakup identitas diri, Kartu Keluarga, ijazah atau Surat Keterangan Lulus, pas foto, serta dokumen tambahan sesuai jalur pendaftaran yang dipilih.',
//     },
//     {
//         id: 4,
//         kategori: 'pendaftaran',
//         pertanyaan: 'Apakah pendaftaran dapat dilakukan secara online?',
//         jawaban:
//             'Informasi mengenai mekanisme pendaftaran dapat dilihat melalui halaman PMB. Silakan ikuti kanal pendaftaran resmi yang disediakan kampus.',
//     },
//     {
//         id: 5,
//         kategori: 'pendaftaran',
//         pertanyaan: 'Bagaimana jika saya salah mengisi data pendaftaran?',
//         jawaban:
//             'Jika masih tersedia fitur perubahan data, calon mahasiswa dapat memperbaikinya melalui akun pendaftaran. Apabila data sudah terkunci, silakan hubungi panitia PMB.',
//     },
//     {
//         id: 6,
//         kategori: 'akademik',
//         pertanyaan: 'Program studi apa saja yang tersedia?',
//         jawaban:
//             'Informasi mengenai program studi, profil, kurikulum, dan prospek karier dapat ditemukan pada halaman Program Studi.',
//     },
//     {
//         id: 7,
//         kategori: 'akademik',
//         pertanyaan: 'Berapa lama masa studi yang harus ditempuh?',
//         jawaban:
//             'Masa studi mengikuti ketentuan kurikulum dan jenjang pendidikan masing-masing program studi. Informasi lebih lengkap dapat diperoleh dari halaman program studi atau bagian akademik.',
//     },
//     {
//         id: 8,
//         kategori: 'akademik',
//         pertanyaan: 'Apakah tersedia kegiatan organisasi mahasiswa?',
//         jawaban:
//             'Informasi mengenai organisasi, kegiatan kemahasiswaan, dan aktivitas kampus dapat diperoleh melalui bagian kemahasiswaan.',
//     },
//     {
//         id: 9,
//         kategori: 'biaya',
//         pertanyaan: 'Berapa biaya kuliah yang harus dibayarkan?',
//         jawaban:
//             'Informasi biaya pendidikan dapat berbeda berdasarkan program studi dan ketentuan tahun akademik. Silakan kunjungi halaman Biaya Kuliah untuk melihat informasi yang tersedia.',
//     },
//     {
//         id: 10,
//         kategori: 'biaya',
//         pertanyaan: 'Apakah biaya kuliah dapat dibayarkan secara bertahap?',
//         jawaban:
//             'Ketentuan pembayaran, termasuk kemungkinan pembayaran secara bertahap, mengikuti kebijakan kampus. Silakan konfirmasi kepada bagian PMB atau administrasi keuangan.',
//     },
//     {
//         id: 11,
//         kategori: 'biaya',
//         pertanyaan: 'Apakah ada biaya tambahan selain biaya kuliah?',
//         jawaban:
//             'Komponen biaya pendidikan dapat mencakup beberapa kebutuhan akademik dan administrasi. Periksa rincian pada halaman Biaya Kuliah atau hubungi bagian PMB.',
//     },
//     {
//         id: 12,
//         kategori: 'beasiswa',
//         pertanyaan: 'Apakah kampus menyediakan program beasiswa?',
//         jawaban:
//             'Informasi mengenai peluang beasiswa dan dukungan pendidikan dapat dilihat pada halaman Beasiswa. Ketersediaan program mengikuti kebijakan dan ketentuan yang berlaku.',
//     },
//     {
//         id: 13,
//         kategori: 'beasiswa',
//         pertanyaan: 'Siapa yang dapat mengajukan beasiswa?',
//         jawaban:
//             'Calon mahasiswa dapat mengajukan beasiswa sesuai persyaratan masing-masing program. Kriteria penerima dapat mencakup prestasi akademik, nonakademik, maupun kondisi ekonomi.',
//     },
//     {
//         id: 14,
//         kategori: 'beasiswa',
//         pertanyaan: 'Bagaimana cara mengajukan beasiswa?',
//         jawaban:
//             'Pelajari jenis beasiswa yang tersedia, siapkan dokumen persyaratan, kemudian ikuti mekanisme pengajuan yang ditentukan oleh kampus.',
//     },
//     {
//         id: 15,
//         kategori: 'umum',
//         pertanyaan: 'Di mana lokasi kampus?',
//         jawaban:
//             'Informasi alamat, petunjuk lokasi, dan kontak kampus dapat ditemukan melalui halaman Kontak.',
//     },
//     {
//         id: 16,
//         kategori: 'umum',
//         pertanyaan: 'Bagaimana cara menghubungi pihak kampus?',
//         jawaban:
//             'Silakan kunjungi halaman Kontak untuk mendapatkan informasi saluran komunikasi resmi kampus dan bagian yang dapat dihubungi.',
//     },
//     {
//         id: 17,
//         kategori: 'umum',
//         pertanyaan: 'Apakah tersedia informasi kegiatan kampus?',
//         jawaban:
//             'Informasi kegiatan, berita, pengumuman, dan aktivitas kampus dapat dilihat melalui halaman Berita dan Publikasi.',
//     },
// ];
    }
}
