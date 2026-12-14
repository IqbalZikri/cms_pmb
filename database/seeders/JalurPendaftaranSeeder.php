<?php

namespace Database\Seeders;

use Illuminate\Database\Seeder;
use Illuminate\Support\Facades\DB;

class JalurPendaftaranSeeder extends Seeder
{
    public function run(): void
    {
        $data = [
            [
                'id' => 1,
                'nm_jalur_pendaftaran' => 'Jalur Tes',
                'deskripsi' => 'Jalur penerimaan mahasiswa baru melalui seleksi tes untuk mengukur kemampuan akademik dan potensi calon mahasiswa.',
                'gambar' => null,

                'ketentuan_umum' => '<ul>
                    <li>Lulusan SMA/SMK/MA atau sederajat.</li>
                    <li>Memiliki ijazah atau Surat Keterangan Lulus (SKL).</li>
                    <li>Memiliki dokumen identitas diri yang masih berlaku.</li>
                    <li>Memilih program studi sesuai ketentuan penerimaan mahasiswa baru.</li>
                    <li>Mengisi formulir pendaftaran secara lengkap dan benar.</li>
                </ul>',

                'jadwal_pelaksanaan' => '<ul>
                    <li><strong>Pendaftaran:</strong> Mengikuti periode PMB yang sedang dibuka.</li>
                    <li><strong>Pelaksanaan tes:</strong> Sesuai jadwal yang ditentukan panitia PMB.</li>
                    <li><strong>Pengumuman:</strong> Setelah proses seleksi selesai.</li>
                    <li><strong>Daftar ulang:</strong> Mengikuti jadwal registrasi mahasiswa baru.</li>
                </ul>',

                'prosedur_pendaftaran' => '<ol>
                    <li>Membuat akun pada portal PMB Universitas Cendekia Abditama.</li>
                    <li>Melengkapi data diri dan informasi pendidikan.</li>
                    <li>Memilih Jalur Tes.</li>
                    <li>Memilih fakultas dan program studi yang diminati.</li>
                    <li>Melakukan pembayaran biaya pendaftaran.</li>
                    <li>Mengikuti tes seleksi sesuai jadwal.</li>
                    <li>Memeriksa pengumuman hasil seleksi melalui portal PMB.</li>
                    <li>Melakukan daftar ulang apabila dinyatakan diterima.</li>
                </ol>',

                'ketentuan_seleksi' => '<ul>
                    <li>Seleksi dilakukan melalui tes yang diselenggarakan oleh panitia PMB.</li>
                    <li>Materi dan bentuk tes mengikuti ketentuan panitia penerimaan mahasiswa baru.</li>
                    <li>Calon mahasiswa wajib mengikuti seluruh tahapan seleksi.</li>
                    <li>Hasil seleksi ditentukan berdasarkan hasil evaluasi panitia.</li>
                </ul>',

                'ketentuan_pembiayaan' => '<ul>
                    <li>Biaya pendaftaran mengikuti ketentuan PMB yang berlaku.</li>
                    <li>Biaya pendidikan mengikuti ketentuan program studi yang dipilih.</li>
                    <li>Informasi biaya kuliah dapat dilihat pada halaman Biaya Kuliah.</li>
                    <li>Pembayaran daftar ulang dilakukan setelah calon mahasiswa dinyatakan diterima.</li>
                </ul>',

                'status' => 'Aktif',
            ],

            [
                'id' => 2,
                'nm_jalur_pendaftaran' => 'Jalur Rapor / Siswa Berprestasi',
                'deskripsi' => 'Jalur penerimaan mahasiswa baru berdasarkan prestasi akademik melalui nilai rapor dan prestasi nonakademik calon mahasiswa.',
                'gambar' => null,

                'ketentuan_umum' => '<ul>
                    <li>Siswa SMA/SMK/MA atau sederajat.</li>
                    <li>Memiliki nilai rapor selama masa pendidikan.</li>
                    <li>Memiliki dokumen identitas diri yang masih berlaku.</li>
                    <li>Memiliki ijazah atau Surat Keterangan Lulus (SKL).</li>
                    <li>Calon mahasiswa dengan prestasi nonakademik dapat melampirkan sertifikat atau piagam penghargaan.</li>
                    <li>Mengisi formulir pendaftaran secara lengkap.</li>
                </ul>',

                'jadwal_pelaksanaan' => '<ul>
                    <li><strong>Pendaftaran:</strong> Mengikuti periode PMB yang sedang dibuka.</li>
                    <li><strong>Pengumpulan dokumen:</strong> Selama proses pendaftaran.</li>
                    <li><strong>Verifikasi rapor:</strong> Sesuai jadwal panitia.</li>
                    <li><strong>Pengumuman:</strong> Setelah proses verifikasi selesai.</li>
                    <li><strong>Daftar ulang:</strong> Mengikuti jadwal registrasi mahasiswa baru.</li>
                </ul>',

                'prosedur_pendaftaran' => '<ol>
                    <li>Membuat akun pada portal PMB UCA.</li>
                    <li>Melengkapi data diri dan riwayat pendidikan.</li>
                    <li>Memilih Jalur Rapor / Siswa Berprestasi.</li>
                    <li>Memilih program studi yang diminati.</li>
                    <li>Mengunggah dokumen rapor sesuai ketentuan.</li>
                    <li>Mengunggah sertifikat atau piagam prestasi apabila tersedia.</li>
                    <li>Menunggu proses verifikasi dokumen oleh panitia.</li>
                    <li>Memeriksa hasil seleksi melalui portal PMB.</li>
                    <li>Melakukan daftar ulang apabila dinyatakan diterima.</li>
                </ol>',

                'ketentuan_seleksi' => '<ul>
                    <li>Seleksi dilakukan melalui penilaian dokumen akademik dan prestasi calon mahasiswa.</li>
                    <li>Penilaian mempertimbangkan nilai rapor selama masa pendidikan.</li>
                    <li>Prestasi akademik maupun nonakademik dapat menjadi bahan pertimbangan.</li>
                    <li>Dokumen yang diunggah harus asli dan dapat diverifikasi.</li>
                    <li>Keputusan penerimaan mengikuti hasil evaluasi panitia PMB.</li>
                </ul>',

                'ketentuan_pembiayaan' => '<ul>
                    <li>Biaya pendaftaran mengikuti ketentuan PMB yang berlaku.</li>
                    <li>Biaya pendidikan mengikuti ketentuan program studi yang dipilih.</li>
                    <li>Potongan atau keringanan biaya mengikuti kebijakan universitas.</li>
                    <li>Pembayaran daftar ulang dilakukan setelah dinyatakan diterima.</li>
                </ul>',

                'status' => 'Aktif',
            ],

            [
                'id' => 3,
                'nm_jalur_pendaftaran' => 'Jalur Beasiswa',
                'deskripsi' => 'Jalur penerimaan mahasiswa baru melalui program bantuan pendidikan bagi calon mahasiswa yang memiliki prestasi maupun membutuhkan dukungan pembiayaan pendidikan.',
                'gambar' => null,

                'ketentuan_umum' => '<ul>
                    <li>Lulusan SMA/SMK/MA atau sederajat.</li>
                    <li>Memenuhi persyaratan umum penerimaan mahasiswa baru.</li>
                    <li>Memiliki dokumen identitas dan dokumen pendidikan yang sah.</li>
                    <li>Memenuhi persyaratan khusus sesuai jenis beasiswa yang dipilih.</li>
                    <li>Bersedia mengikuti proses seleksi dan verifikasi dokumen.</li>
                    <li>Bersedia mematuhi ketentuan penerima beasiswa yang ditetapkan universitas.</li>
                </ul>',

                'jadwal_pelaksanaan' => '<ul>
                    <li><strong>Pendaftaran:</strong> Mengikuti periode pembukaan beasiswa.</li>
                    <li><strong>Pengumpulan dokumen:</strong> Sesuai jadwal masing-masing program beasiswa.</li>
                    <li><strong>Verifikasi administrasi:</strong> Setelah dokumen diterima panitia.</li>
                    <li><strong>Seleksi beasiswa:</strong> Sesuai ketentuan program beasiswa.</li>
                    <li><strong>Pengumuman:</strong> Sesuai jadwal yang ditetapkan universitas.</li>
                </ul>',

                'prosedur_pendaftaran' => '<ol>
                    <li>Membuat akun pada portal PMB UCA.</li>
                    <li>Melengkapi data diri dan riwayat pendidikan.</li>
                    <li>Memilih Jalur Beasiswa.</li>
                    <li>Memilih jenis beasiswa yang diminati.</li>
                    <li>Melengkapi dokumen persyaratan umum dan khusus.</li>
                    <li>Mengunggah dokumen pendukung sesuai jenis beasiswa.</li>
                    <li>Mengikuti proses verifikasi dan seleksi beasiswa.</li>
                    <li>Menunggu pengumuman hasil seleksi.</li>
                    <li>Melakukan registrasi apabila dinyatakan sebagai penerima beasiswa.</li>
                </ol>',

                'ketentuan_seleksi' => '<ul>
                    <li>Seleksi dilakukan berdasarkan persyaratan masing-masing program beasiswa.</li>
                    <li>Penilaian dapat mempertimbangkan prestasi akademik, nonakademik, kondisi sosial ekonomi, maupun kriteria khusus lainnya.</li>
                    <li>Panitia berhak melakukan verifikasi terhadap dokumen yang disampaikan.</li>
                    <li>Calon penerima beasiswa dapat mengikuti wawancara atau seleksi tambahan apabila diperlukan.</li>
                    <li>Keputusan penerima beasiswa ditetapkan oleh pihak universitas.</li>
                </ul>',

                'ketentuan_pembiayaan' => '<p><strong>Program Beasiswa Universitas Cendekia Abditama:</strong></p>
                <ul>
                    <li><strong>Cendekia Berprestasi:</strong> Prestasi Nonakademik, Tahfidz, Yatim, dan Ojek Online.</li>
                    <li><strong>Asa Cendekia:</strong> KIP-K, Tangerang Gemilang, dan CSR.</li>
                    <li><strong>Guru Nusantara:</strong> Program beasiswa bagi calon mahasiswa yang memenuhi kriteria program.</li>
                    <li><strong>Insan Cendekia:</strong> Program beasiswa internal sesuai kebijakan universitas.</li>
                </ul>
                <p>Besaran bantuan, komponen biaya yang ditanggung, serta mekanisme pencairan mengikuti ketentuan resmi masing-masing program beasiswa.</p>',

                'status' => 'Aktif',
            ],

            [
                'id' => 4,
                'nm_jalur_pendaftaran' => 'Jalur Pindahan',
                'deskripsi' => 'Jalur penerimaan mahasiswa bagi calon mahasiswa yang telah menempuh pendidikan tinggi di perguruan tinggi lain dan ingin melanjutkan studi di Universitas Cendekia Abditama.',
                'gambar' => null,

                'ketentuan_umum' => '<ul>
                    <li>Berasal dari perguruan tinggi asal yang memiliki legalitas sesuai ketentuan.</li>
                    <li>Memiliki status akademik yang dapat dibuktikan.</li>
                    <li>Memiliki transkrip nilai dari perguruan tinggi asal.</li>
                    <li>Memiliki surat keterangan pindah atau dokumen akademik pendukung apabila dipersyaratkan.</li>
                    <li>Memilih program studi sesuai ketentuan penerimaan mahasiswa pindahan.</li>
                    <li>Bersedia mengikuti proses evaluasi dan konversi mata kuliah.</li>
                </ul>',

                'jadwal_pelaksanaan' => '<ul>
                    <li><strong>Pendaftaran:</strong> Mengikuti periode penerimaan mahasiswa baru.</li>
                    <li><strong>Verifikasi dokumen:</strong> Setelah dokumen dinyatakan lengkap.</li>
                    <li><strong>Evaluasi akademik:</strong> Sesuai jadwal program studi.</li>
                    <li><strong>Konversi mata kuliah:</strong> Setelah proses evaluasi akademik.</li>
                    <li><strong>Registrasi:</strong> Sesuai jadwal yang ditetapkan universitas.</li>
                </ul>',

                'prosedur_pendaftaran' => '<ol>
                    <li>Membuat akun pada portal PMB UCA.</li>
                    <li>Melengkapi data diri dan riwayat pendidikan tinggi.</li>
                    <li>Memilih Jalur Pindahan.</li>
                    <li>Memilih program studi tujuan.</li>
                    <li>Mengunggah transkrip nilai dan dokumen akademik lainnya.</li>
                    <li>Mengunggah surat keterangan pindah apabila dipersyaratkan.</li>
                    <li>Menunggu proses pemeriksaan dokumen oleh bagian akademik.</li>
                    <li>Mengikuti proses evaluasi dan konversi mata kuliah.</li>
                    <li>Melakukan registrasi apabila dinyatakan memenuhi persyaratan.</li>
                </ol>',

                'ketentuan_seleksi' => '<ul>
                    <li>Seleksi dilakukan melalui pemeriksaan kelengkapan dan keabsahan dokumen akademik.</li>
                    <li>Kesesuaian program studi asal dan program studi tujuan menjadi bahan pertimbangan.</li>
                    <li>Nilai mata kuliah sebelumnya dievaluasi untuk menentukan mata kuliah yang dapat dikonversi.</li>
                    <li>Jumlah SKS yang diakui ditentukan berdasarkan hasil evaluasi akademik.</li>
                    <li>Keputusan penerimaan dan konversi mata kuliah mengikuti ketentuan universitas.</li>
                </ul>',

                'ketentuan_pembiayaan' => '<ul>
                    <li>Biaya pendaftaran mengikuti ketentuan PMB.</li>
                    <li>Biaya pendidikan mengikuti program studi yang dipilih.</li>
                    <li>Biaya administrasi akademik mengikuti ketentuan universitas.</li>
                    <li>Biaya tambahan terkait proses pindahan diinformasikan oleh bagian PMB atau akademik.</li>
                </ul>',

                'status' => 'Aktif',
            ],

            [
                'id' => 5,
                'nm_jalur_pendaftaran' => 'RPL-TK (Transfer Kredit)',
                'deskripsi' => 'Jalur Rekognisi Pembelajaran Lampau melalui Transfer Kredit yang memberikan kesempatan memperoleh pengakuan atas capaian pembelajaran dari pendidikan formal sebelumnya.',
                'gambar' => null,

                'ketentuan_umum' => '<ul>
                    <li>Memiliki riwayat pendidikan formal sebelumnya.</li>
                    <li>Memiliki ijazah dan transkrip nilai dari pendidikan tinggi sebelumnya.</li>
                    <li>Memiliki dokumen pendukung yang membuktikan capaian pembelajaran.</li>
                    <li>Memenuhi persyaratan administrasi penerimaan mahasiswa baru.</li>
                    <li>Memilih program studi yang menerima proses RPL.</li>
                    <li>Bersedia mengikuti asesmen dan evaluasi akademik.</li>
                </ul>',

                'jadwal_pelaksanaan' => '<ul>
                    <li><strong>Pendaftaran:</strong> Mengikuti periode penerimaan mahasiswa RPL.</li>
                    <li><strong>Pengumpulan dokumen:</strong> Selama proses pendaftaran.</li>
                    <li><strong>Asesmen dan evaluasi:</strong> Sesuai jadwal asesor dan program studi.</li>
                    <li><strong>Penetapan hasil rekognisi:</strong> Setelah proses asesmen selesai.</li>
                    <li><strong>Registrasi:</strong> Sesuai jadwal yang ditetapkan universitas.</li>
                </ul>',

                'prosedur_pendaftaran' => '<ol>
                    <li>Membuat akun pada portal PMB UCA.</li>
                    <li>Melengkapi data diri dan riwayat pendidikan.</li>
                    <li>Memilih Jalur RPL-TK.</li>
                    <li>Memilih program studi tujuan.</li>
                    <li>Mengunggah ijazah dan transkrip nilai pendidikan sebelumnya.</li>
                    <li>Mengunggah dokumen pendukung capaian pembelajaran.</li>
                    <li>Mengikuti proses asesmen dan evaluasi oleh asesor.</li>
                    <li>Menerima hasil pengakuan atau transfer kredit.</li>
                    <li>Melakukan registrasi sesuai hasil evaluasi.</li>
                </ol>',

                'ketentuan_seleksi' => '<ul>
                    <li>Evaluasi dilakukan terhadap capaian pembelajaran dari pendidikan formal sebelumnya.</li>
                    <li>Kesesuaian capaian pembelajaran dengan kurikulum program studi menjadi dasar penilaian.</li>
                    <li>Dokumen akademik harus dapat diverifikasi keabsahannya.</li>
                    <li>Proses asesmen dilakukan oleh asesor atau pihak yang berwenang.</li>
                    <li>Jumlah kredit yang diakui ditetapkan berdasarkan hasil evaluasi.</li>
                </ul>',

                'ketentuan_pembiayaan' => '<ul>
                    <li>Biaya pendaftaran mengikuti ketentuan PMB.</li>
                    <li>Biaya asesmen atau evaluasi RPL mengikuti kebijakan universitas.</li>
                    <li>Biaya pendidikan mengikuti ketentuan program studi dan hasil pengakuan kredit.</li>
                    <li>Informasi rincian pembiayaan dapat diperoleh melalui bagian PMB.</li>
                </ul>',

                'status' => 'Aktif',
            ],

            [
                'id' => 6,
                'nm_jalur_pendaftaran' => 'RPL-PK (Perolehan Kredit)',
                'deskripsi' => 'Jalur Rekognisi Pembelajaran Lampau melalui Perolehan Kredit yang memberikan kesempatan memperoleh pengakuan atas kompetensi dan pengalaman belajar dari pekerjaan, pelatihan, sertifikasi, serta pembelajaran nonformal dan informal.',
                'gambar' => null,

                'ketentuan_umum' => '<ul>
                    <li>Memiliki pengalaman kerja atau pengalaman pembelajaran yang relevan dengan program studi tujuan.</li>
                    <li>Memiliki dokumen pendukung yang membuktikan kompetensi dan pengalaman.</li>
                    <li>Memiliki sertifikat pelatihan atau sertifikasi kompetensi apabila tersedia.</li>
                    <li>Memenuhi persyaratan akademik dan administrasi yang ditetapkan universitas.</li>
                    <li>Memilih program studi yang menerima proses RPL.</li>
                    <li>Bersedia mengikuti proses asesmen kompetensi.</li>
                </ul>',

                'jadwal_pelaksanaan' => '<ul>
                    <li><strong>Pendaftaran:</strong> Mengikuti periode penerimaan mahasiswa RPL.</li>
                    <li><strong>Pengumpulan portofolio:</strong> Selama proses pendaftaran.</li>
                    <li><strong>Asesmen kompetensi:</strong> Sesuai jadwal yang ditentukan asesor.</li>
                    <li><strong>Evaluasi dan penetapan kredit:</strong> Setelah proses asesmen selesai.</li>
                    <li><strong>Registrasi:</strong> Sesuai jadwal yang ditetapkan universitas.</li>
                </ul>',

                'prosedur_pendaftaran' => '<ol>
                    <li>Membuat akun pada portal PMB UCA.</li>
                    <li>Melengkapi data diri dan riwayat pengalaman.</li>
                    <li>Memilih Jalur RPL-PK.</li>
                    <li>Memilih program studi tujuan.</li>
                    <li>Mengisi formulir pengajuan rekognisi pembelajaran lampau.</li>
                    <li>Menyusun portofolio pengalaman kerja dan pembelajaran.</li>
                    <li>Mengunggah sertifikat, surat keterangan kerja, atau dokumen pendukung lainnya.</li>
                    <li>Mengikuti proses asesmen oleh asesor.</li>
                    <li>Menerima hasil penilaian dan pengakuan kredit.</li>
                    <li>Melakukan registrasi sesuai hasil evaluasi.</li>
                </ol>',

                'ketentuan_seleksi' => '<ul>
                    <li>Penilaian dilakukan berdasarkan bukti kompetensi dan pengalaman pembelajaran.</li>
                    <li>Portofolio menjadi salah satu bahan utama dalam proses asesmen.</li>
                    <li>Pengalaman kerja harus relevan dengan capaian pembelajaran program studi.</li>
                    <li>Asesor dapat melakukan wawancara, demonstrasi, atau metode asesmen lainnya.</li>
                    <li>Pengakuan kredit ditetapkan berdasarkan hasil evaluasi asesor.</li>
                    <li>Keputusan akhir mengikuti ketentuan penyelenggaraan RPL universitas.</li>
                </ul>',

                'ketentuan_pembiayaan' => '<ul>
                    <li>Biaya pendaftaran mengikuti ketentuan PMB.</li>
                    <li>Biaya asesmen dan evaluasi portofolio mengikuti kebijakan universitas.</li>
                    <li>Biaya pendidikan mengikuti ketentuan program studi dan hasil pengakuan kredit.</li>
                    <li>Informasi rincian biaya dapat diperoleh melalui bagian PMB.</li>
                </ul>',

                'status' => 'Aktif',
            ],
        ];

        foreach ($data as $item) {
            DB::table('jalur_pendaftarans')->updateOrInsert(
                ['id' => $item['id']],
                $item
            );
        }
    }
}
