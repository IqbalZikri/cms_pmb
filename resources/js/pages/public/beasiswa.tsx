import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import {
    ArrowDown,
    ArrowRight,
    ArrowUpRight,
    Award,
    BookOpen,
    CheckCircle2,
    ChevronRight,
    GraduationCap,
    HeartHandshake,
    Landmark,
    Medal,
    ScrollText,
    ShieldCheck,
    Sparkles,
    Star,
    Users,
    Wallet,
    BookMarked,
    Bike,
    Heart,
    Building2,
    FileCheck,
    Clock,
    ExternalLink,
} from 'lucide-react';

// ======================================================
// TYPES
// ======================================================

interface TautanBeasiswa {
    label: string;
    url: string;
}

interface Beasiswa {
    id: string;
    kategori: string;
    nama: string;
    slogan?: string;
    deskripsi: string;
    icon: React.ElementType;
    ketentuanUmum?: string[];
    persyaratan: string[];
    seleksi: string[];
    pembiayaan?: string;
    keunggulan?: string[];
    mekanisme?: string[];
    pelaksanaan?: string;
    catatan?: string[];
    tautan?: TautanBeasiswa[];
    statusProsedur?: string;
}

interface KategoriBeasiswa {
    id: string;
    nama: string;
    slogan: string;
    deskripsi: string;
    icon: React.ElementType;
}

// ======================================================
// KATEGORI BEASISWA
// ======================================================

const kategoriBeasiswa: KategoriBeasiswa[] = [
    {
        id: 'prestasi',
        nama: 'Cendekia Berprestasi',
        slogan: 'Mengukir Prestasi, Menginspirasi Negeri',
        deskripsi:
            'Program apresiasi bagi calon mahasiswa yang memiliki prestasi, bakat, dedikasi, dan potensi di berbagai bidang.',
        icon: Award,
    },
    {
        id: 'asa',
        nama: 'Asa Cendekia',
        slogan: 'Merawat Harapan, Mewujudkan Masa Depan',
        deskripsi:
            'Program bantuan pendidikan untuk memperluas kesempatan memperoleh pendidikan tinggi bagi masyarakat.',
        icon: HeartHandshake,
    },
    {
        id: 'guru',
        nama: 'Cendekia Guru Nusantara',
        slogan: 'Mencerdaskan Pendidik, Memajukan Negeri',
        deskripsi:
            'Program bantuan pendidikan bagi para pendidik yang ingin melanjutkan atau menuntaskan pendidikan formal.',
        icon: BookOpen,
    },
    {
        id: 'insan',
        nama: 'Insan Cendekia',
        slogan: 'Bersama Yayasan Islamic Village',
        deskripsi:
            'Program beasiswa internal Yayasan Islamic Village untuk keluarga besar Yayasan Islamic Village dan Universitas Cendekia Abditama.',
        icon: Landmark,
    },
];

// ======================================================
// DATA BEASISWA
// ======================================================

const daftarBeasiswa: Beasiswa[] = [
    // --------------------------------------------------
    // CENDEKIA BERPRESTASI
    // --------------------------------------------------

    {
        id: 'non-akademik',
        kategori: 'prestasi',
        nama: 'Prestasi Non-Akademik',
        slogan: 'Apresiasi Bakat dan Prestasi',
        deskripsi:
            'Universitas Cendekia Abditama mengapresiasi calon mahasiswa yang memiliki bakat atau prestasi non-akademik di berbagai bidang, seperti olahraga, seni, keagamaan, organisasi, dan kompetisi.',
        icon: Medal,
        ketentuanUmum: [
            'Diperuntukkan bagi calon mahasiswa yang memiliki bakat atau prestasi non-akademik.',
            'Prestasi dapat berasal dari bidang olahraga, seni, keagamaan, organisasi, dan kompetisi lainnya.',
        ],
        persyaratan: [
            'Calon mahasiswa merupakan lulusan SLTA (SMA/SMK/MA/Paket C) dua tahun terakhir, yaitu 2027 dan 2026.',
            'Memiliki minimal penghargaan atau juara pada tingkat Kabupaten/Kota.',
            'Dibuktikan dengan sertifikat atau piagam yang mencantumkan identitas peserta, penyelenggara, tingkat kompetisi, dan tahun penyelenggaraan.',
        ],
        seleksi: [
            'Calon mahasiswa menyerahkan seluruh dokumen persyaratan kepada tim PMB untuk diverifikasi.',
            'Tim verifikasi melakukan penilaian terhadap dokumen yang telah diserahkan.',
            'Tim verifikasi memberikan rekomendasi atau hasil penilaian dokumen berupa lulus atau tidak lulus.',
            'Hasil seleksi diumumkan dalam waktu tiga hari kerja sejak dokumen diunggah.',
            'Batas waktu registrasi maksimal 14 hari setelah pendaftar dinyatakan diterima atau lolos seleksi.',
        ],
        pembiayaan:
            'Ketentuan pembiayaan yang diperoleh mengikuti SK Rektor tentang Biaya Kuliah Universitas Cendekia Abditama.',
        statusProsedur: 'Diagram alur penerimaan belum tersedia.',
    },

    {
        id: 'tahfidz',
        kategori: 'prestasi',
        nama: 'Tahfidz Al-Qur’an',
        slogan: 'Apresiasi Dedikasi Spiritual',
        deskripsi:
            'Melalui jalur ini, Universitas Cendekia Abditama memberikan apresiasi atas dedikasi spiritual calon mahasiswa yang memiliki hafalan Al-Qur’an. Program ini bertujuan membentuk generasi intelektual yang memiliki dasar religius yang kuat.',
        icon: BookMarked,
        ketentuanUmum: [
            'Diperuntukkan bagi calon mahasiswa yang memiliki hafalan Al-Qur’an.',
            'Menjadi bentuk apresiasi terhadap dedikasi spiritual calon mahasiswa.',
        ],
        persyaratan: [
            'Calon mahasiswa merupakan lulusan SLTA (SMA/SMK/MA/Paket C) dua tahun terakhir, yaitu 2027 dan 2026.',
            'Mengikuti tes akademik berbasis CBT.',
            'Memiliki hafalan Al-Qur’an minimal 5 juz.',
            'Dibuktikan dengan sertifikat, syahadah, atau surat keterangan hafalan Al-Qur’an.',
        ],
        seleksi: [
            'Mengikuti tes hafalan oleh tim penguji yang ditunjuk oleh pimpinan.',
            'Mengisi asesmen diri jalur Tahfidz.',
            'Calon mahasiswa mengikuti tes hafalan sesuai jadwal atau waktu yang telah ditentukan.',
            'Tim penguji memberikan penilaian berdasarkan hasil tes hafalan.',
            'Tim penguji memberikan rekomendasi hasil tes berupa lulus atau tidak lulus.',
            'Hasil seleksi diumumkan dalam waktu tiga hari kerja sejak dokumen diunggah.',
            'Batas waktu registrasi maksimal 14 hari setelah pendaftar dinyatakan diterima atau lolos seleksi.',
        ],
        pembiayaan:
            'Ketentuan pembiayaan yang diperoleh mengikuti SK Rektor tentang Biaya Kuliah Universitas Cendekia Abditama.',
        statusProsedur: 'Diagram alur penerimaan belum tersedia.',
    },

    {
        id: 'yatim',
        kategori: 'prestasi',
        nama: 'Beasiswa Yatim',
        slogan: 'Kesempatan Pendidikan untuk Masa Depan',
        deskripsi:
            'Program bantuan finansial atau pembebasan biaya kuliah yang diberikan Universitas Cendekia Abditama kepada calon mahasiswa yang kehilangan ayah (yatim) atau kedua orang tuanya (yatim piatu), untuk memastikan mereka dapat menempuh pendidikan tinggi tanpa hambatan biaya.',
        icon: Heart,
        ketentuanUmum: [
            'Diperuntukkan bagi calon mahasiswa yatim atau yatim piatu.',
            'Memberikan dukungan pendidikan agar calon mahasiswa dapat melanjutkan pendidikan tinggi tanpa hambatan biaya.',
        ],
        persyaratan: [
            'Calon mahasiswa merupakan lulusan SLTA (SMA/SMK/MA/Paket C) dua tahun terakhir, yaitu 2027 dan 2026.',
            'Mengikuti tes akademik.',
            'Melampirkan surat keterangan kematian orang tua dari kelurahan atau desa.',
            'Melampirkan surat keterangan tidak mampu.',
            'Melampirkan surat penghasilan orang tua (ibu) bermaterai.',
            'Melampirkan Kartu Keluarga (KK) yang sudah diperbarui.',
        ],
        seleksi: [
            'Calon mahasiswa menyerahkan seluruh dokumen persyaratan kepada tim PMB untuk diverifikasi.',
            'Tim verifikasi melakukan penilaian terhadap dokumen yang telah diserahkan.',
            'Tim verifikasi memberikan rekomendasi atau hasil penilaian dokumen berupa lulus atau tidak lulus.',
            'Hasil seleksi diumumkan dalam waktu tiga hari kerja sejak dokumen diunggah.',
            'Batas waktu registrasi maksimal 14 hari setelah pendaftar dinyatakan diterima atau lolos seleksi.',
        ],
        pembiayaan:
            'Ketentuan pembiayaan yang diperoleh mengikuti SK Rektor tentang Biaya Kuliah Universitas Cendekia Abditama.',
        statusProsedur:
            'Alur penerimaan masih dalam tahap persiapan dan penetapan.',
    },

    {
        id: 'ojek-online',
        kategori: 'prestasi',
        nama: 'Beasiswa Ojek Online',
        slogan: 'Dukungan untuk Keluarga Pengemudi',
        deskripsi:
            'Program bantuan finansial atau pembebasan biaya kuliah yang diberikan Universitas Cendekia Abditama kepada calon mahasiswa yang bekerja sebagai pengemudi ojek online atau merupakan anak dari pengemudi ojek online.',
        icon: Bike,
        ketentuanUmum: [
            'Diperuntukkan bagi calon mahasiswa yang bekerja sebagai pengemudi ojek online atau anak dari pengemudi ojek online.',
            'Memberikan kesempatan memperoleh pendidikan tinggi melalui bantuan biaya pendidikan.',
        ],
        persyaratan: [
            'Calon mahasiswa merupakan lulusan SLTA (SMA/SMK/MA/Paket C).',
            'Mengikuti tes akademik.',
            'Melampirkan akun resmi pengguna driver sesuai dengan ketentuan.',
            'Melampirkan surat keterangan tidak mampu.',
            'Melampirkan Kartu Keluarga (KK).',
        ],
        seleksi: [
            'Calon mahasiswa menyerahkan seluruh dokumen persyaratan kepada tim PMB untuk diverifikasi.',
            'Tim verifikasi melakukan penilaian terhadap dokumen yang telah diserahkan.',
            'Tim verifikasi memberikan rekomendasi atau hasil penilaian dokumen berupa lulus atau tidak lulus.',
            'Hasil seleksi diumumkan dalam waktu tiga hari kerja sejak dokumen diunggah.',
            'Batas waktu registrasi maksimal 14 hari setelah pendaftar dinyatakan diterima atau lolos seleksi.',
        ],
        pembiayaan:
            'Ketentuan pembiayaan yang diperoleh mengikuti SK Rektor tentang Biaya Kuliah Universitas Cendekia Abditama.',
        statusProsedur:
            'Alur penerimaan masih dalam tahap persiapan dan penetapan.',
    },

    // --------------------------------------------------
    // ASA CENDEKIA
    // --------------------------------------------------

    {
        id: 'kip-kuliah',
        kategori: 'asa',
        nama: 'Kartu Indonesia Pintar Kuliah (KIP-K)',
        slogan: 'Kesempatan Kuliah untuk Semua',
        deskripsi:
            'Kartu Indonesia Pintar Kuliah (KIP-K) merupakan bantuan biaya pendidikan bagi calon mahasiswa dari keluarga dengan keterbatasan ekonomi, tetapi memiliki potensi akademik yang baik. Pelaksanaannya diatur oleh Kementerian Pendidikan Tinggi, Sains, dan Teknologi dengan kuota yang telah ditetapkan.',
        icon: GraduationCap,
        ketentuanUmum: [
            'Calon mahasiswa belum pernah mendaftar atau belum terdaftar di kampus lain.',
            'Memiliki potensi akademik yang baik, tetapi memiliki keterbatasan ekonomi atau berasal dari keluarga miskin/rentan miskin.',
        ],
        keunggulan: [
            'Pembebasan biaya kuliah atau biaya pendidikan yang dibayarkan langsung kepada Universitas Cendekia Abditama.',
            'Bantuan biaya hidup yang ditetapkan oleh Pusat Layanan Pembiayaan Pendidikan (PUSLAPDIK) berdasarkan perhitungan indeks harga lokal dari masing-masing wilayah perguruan tinggi.',
        ],
        persyaratan: [
            'Calon mahasiswa merupakan lulusan SLTA (SMA/SMK/MA/Paket C) tiga tahun terakhir, yaitu 2027, 2026, dan 2025.',
            'Wajib terdaftar atau memiliki akun KIP Kuliah Kemendiktisaintek.',
            'Tidak sedang menerima bantuan biaya pendidikan atau beasiswa lain dari APBN/APBD.',
            'Masuk dalam Data Tunggal Sosial Ekonomi Nasional (DTSEN) desil 1–4.',
        ],
        seleksi: [
            'Calon mahasiswa mendaftar melalui sistem resmi KIP Kuliah dan memperoleh nomor pendaftaran KIP Kuliah.',
            'Mengisi formulir dan melengkapi dokumen pendukung yang tersedia pada akun KIP Kuliah.',
            'Calon mahasiswa melakukan pendaftaran melalui sistem PMB Universitas Cendekia Abditama.',
        ],
        mekanisme: [
            'Mengakses website resmi KIP Kuliah Kemendiktisaintek.',
            'Melakukan pendaftaran dan memperoleh nomor pendaftaran KIP Kuliah.',
            'Mengisi formulir serta melengkapi dokumen pendukung pada akun KIP Kuliah.',
            'Melakukan pendaftaran melalui sistem PMB Universitas Cendekia Abditama.',
        ],
        pembiayaan:
            'Bantuan KIP Kuliah berupa bantuan biaya pendidikan dan bantuan biaya hidup. Besaran bantuan ditentukan oleh Kemendiktisaintek.',
        pelaksanaan:
            'Pendaftaran dan seleksi KIP Kuliah diselenggarakan sesuai jadwal jalur beasiswa KIP di PMB UCA Tahun Akademik 2027/2028 dan mengacu pada pedoman KIP Kuliah Kemendiktisaintek tahun 2027.',
        tautan: [
            {
                label: 'Website KIP Kuliah',
                url: 'https://kip-kuliah.kemdiktisaintek.go.id/',
            },
            {
                label: 'Pendaftaran PMB UCA',
                url: 'https://uca.ecampuz.com/eadmisi/',
            },
        ],
        statusProsedur: 'Diagram alur penerimaan belum tersedia.',
    },

    {
        id: 'tanggem',
        kategori: 'asa',
        nama: 'Tangerang Gemilang (TANGGEM)',
        slogan: 'Pendidikan untuk Putra-Putri Daerah',
        deskripsi:
            'Beasiswa Tangerang Gemilang merupakan program bantuan biaya pendidikan (Full Funding) dari Pemerintah Kabupaten Tangerang yang ditujukan bagi masyarakat berpenghasilan rendah atau keluarga kurang mampu yang berdomisili di Kabupaten Tangerang.',
        icon: Landmark,
        ketentuanUmum: [
            'Beasiswa khusus putra-putri daerah Kabupaten Tangerang.',
            'Terdaftar dalam Data Tunggal Sosial Ekonomi Nasional (DTSEN) kategori desil 1 sampai 4.',
            'Pendaftaran terbuka bagi calon mahasiswa baru, mahasiswa aktif (On Going), dan mahasiswa semester akhir.',
        ],
        keunggulan: [
            'Bantuan biaya kuliah.',
            'Bantuan biaya hidup.',
            'Bantuan biaya penelitian khusus mahasiswa semester akhir.',
        ],
        persyaratan: [
            'Berdomisili di Kabupaten Tangerang, dibuktikan dengan KTP atau Kartu Keluarga.',
            'Merupakan siswa kelas 12 atau lulusan tahun berjalan.',
            'Berusia maksimal 20 tahun.',
            'Diutamakan terdaftar dalam DTSEN desil 1–4.',
            'Lolos seleksi Beasiswa Tangerang Gemilang.',
        ],
        seleksi: [
            'Calon mahasiswa mendaftar melalui tautan resmi Beasiswa Tangerang Gemilang.',
            'Mengikuti mekanisme seleksi sesuai ketentuan yang berlaku dari Pemerintah Kabupaten Tangerang.',
        ],
        mekanisme: [
            'Mengakses website resmi Beasiswa Tangerang Gemilang.',
            'Melakukan pendaftaran sesuai petunjuk penyelenggara.',
            'Mengikuti tahapan seleksi sesuai peraturan Pemerintah Kabupaten Tangerang.',
        ],
        pembiayaan:
            'Program ini mencakup bantuan biaya kuliah, biaya hidup, dan biaya penelitian khusus mahasiswa semester akhir.',
        pelaksanaan:
            'Waktu pelaksanaan mengikuti peraturan Pemerintah Kabupaten Tangerang sebagai badan penyelenggara.',
        tautan: [
            {
                label: 'Website Beasiswa Tangerang Gemilang',
                url: 'https://beasiswa.tangerangkab.go.id/',
            },
        ],
    },

    {
        id: 'csr',
        kategori: 'asa',
        nama: 'Corporate Social Responsibility (CSR)',
        slogan: 'Kolaborasi untuk Pendidikan',
        deskripsi:
            'Beasiswa Corporate Social Responsibility (CSR) merupakan bentuk bantuan biaya pendidikan yang diberikan oleh perusahaan kepada pelajar, mahasiswa, atau anak karyawan sebagai wujud tanggung jawab sosial dan lingkungan perusahaan.',
        icon: Building2,
        persyaratan: [],
        seleksi: [],
        catatan: [
            'Informasi mengenai persyaratan, mekanisme seleksi, dan ketentuan pembiayaan khusus program CSR belum dirinci dalam dokumen sumber.',
        ],
    },

    // --------------------------------------------------
    // GURU NUSANTARA
    // --------------------------------------------------

    {
        id: 'guru-nusantara',
        kategori: 'guru',
        nama: 'Beasiswa Guru Nusantara',
        slogan: 'Mencerdaskan Pendidik, Memajukan Negeri',
        deskripsi:
            'Beasiswa ini merupakan bantuan biaya atau pembebasan sebagian komponen biaya studi yang diberikan kepada para pendidik (guru) agar dapat melanjutkan atau menuntaskan pendidikan formal ke jenjang yang lebih tinggi.',
        icon: BookOpen,
        ketentuanUmum: [
            'Berlaku untuk seluruh program studi kecuali Fakultas Ilmu Kesehatan dan Magister Pendidikan Agama Islam.',
        ],
        persyaratan: [
            'Aktif bekerja sebagai guru berstatus tetap pada jenjang SD/SMP/SMA/SMK/MA atau sederajat dengan masa kerja minimal satu tahun.',
            'Mengajukan permohonan beasiswa dengan menyertakan bukti pengangkatan sebagai guru (SK).',
            'Melampirkan Kartu Keluarga sebagai bukti anggota keluarga yang berprofesi sebagai guru.',
            'Melampirkan surat rekomendasi dari organisasi profesi guru, seperti PGRI, PGRA, PGTK, MGMP, atau organisasi lainnya.',
        ],
        seleksi: [
            'Calon mahasiswa menyerahkan seluruh dokumen persyaratan kepada tim PMB untuk diverifikasi.',
            'Tim verifikasi melakukan penilaian terhadap dokumen yang telah diserahkan.',
            'Tim verifikasi memberikan rekomendasi atau hasil penilaian dokumen berupa lulus atau tidak lulus.',
            'Hasil seleksi diumumkan dalam waktu tiga hari kerja sejak dokumen diunggah.',
            'Batas waktu registrasi maksimal 14 hari setelah pendaftar dinyatakan diterima atau lolos seleksi.',
        ],
        pembiayaan:
            'Ketentuan pembiayaan yang diperoleh mengikuti SK Rektor tentang Biaya Kuliah Universitas Cendekia Abditama.',
    },

    // --------------------------------------------------
    // INSAN CENDEKIA
    // --------------------------------------------------

    {
        id: 'insan-cendekia',
        kategori: 'insan',
        nama: 'Beasiswa Insan Cendekia (Internal YIV)',
        slogan: 'Apresiasi Keluarga Besar Islamic Village',
        deskripsi:
            'Beasiswa ini diberikan oleh Yayasan Islamic Village kepada calon mahasiswa lulusan sekolah Yayasan Islamic Village, karyawan Yayasan Islamic Village, dan keluarga alumni Universitas Cendekia Abditama.',
        icon: Users,
        ketentuanUmum: [
            'Berlaku untuk seluruh program studi kecuali Fakultas Ilmu Kesehatan.',
        ],
        persyaratan: [
            'Lulusan sekolah Yayasan Islamic Village dalam tiga tahun terakhir.',
            'Karyawan Yayasan Islamic Village yang dibuktikan dengan SK pengangkatan karyawan.',
            'Keluarga alumni Universitas Cendekia Abditama.',
        ],
        seleksi: [
            'Calon mahasiswa menyerahkan seluruh dokumen persyaratan kepada tim PMB untuk diverifikasi.',
            'Tim verifikasi melakukan penilaian terhadap dokumen yang telah diserahkan.',
            'Tim verifikasi memberikan rekomendasi atau hasil penilaian dokumen.',
        ],
        pembiayaan:
            'Ketentuan pembiayaan yang diperoleh mengikuti SK Rektor tentang Biaya Kuliah Universitas Cendekia Abditama.',
    },
];

const fadeUp = {
    hidden: {
        opacity: 0,
        y: 30,
    },
    visible: {
        opacity: 1,
        y: 0,
        transition: {
            duration: 0.6,
            ease: 'easeOut' as const,
        },
    },
};

// ======================================================
// REUSABLE SECTION
// ======================================================

interface DetailSectionProps {
    title: string;
    icon: React.ElementType;
    items: string[];
    variant?: 'default' | 'number';
}

function DetailSection({
    title,
    icon: Icon,
    items,
    variant = 'default',
}: DetailSectionProps) {
    if (!items.length) return null;

    return (
        <div className="rounded-2xl border border-border bg-card p-5 sm:p-7">
            <div className="mb-6 flex items-center gap-3">
                <div className="flex size-10 shrink-0 items-center justify-center rounded-xl bg-[var(--forest)]/10 text-[var(--forest)]">
                    <Icon size={20} />
                </div>

                <h4 className="text-lg font-bold text-[var(--ink)] md:text-xl">
                    {title}
                </h4>
            </div>

            <div className="space-y-4">
                {items.map((item, index) => (
                    <div key={index} className="flex items-start gap-3">
                        {variant === 'number' ? (
                            <span className="flex size-7 shrink-0 items-center justify-center rounded-full bg-[var(--forest)] text-xs font-bold text-white md:text-base">
                                {index + 1}
                            </span>
                        ) : (
                            <CheckCircle2
                                size={18}
                                className="mt-0.5 shrink-0 text-[var(--forest)]"
                            />
                        )}

                        <p className="text-sm leading-7 text-muted-foreground md:text-lg">
                            {item}
                        </p>
                    </div>
                ))}
            </div>
        </div>
    );
}

// ======================================================
// MAIN COMPONENT
// ======================================================

export default function Beasiswa() {
    const [kategoriAktif, setKategoriAktif] = useState('prestasi');
    const [beasiswaAktif, setBeasiswaAktif] = useState('non-akademik');

    const kategoriTerpilih = kategoriBeasiswa.find(
        (item) => item.id === kategoriAktif,
    );

    const daftarKategoriAktif = daftarBeasiswa.filter(
        (item) => item.kategori === kategoriAktif,
    );

    const beasiswaTerpilih = daftarBeasiswa.find(
        (item) => item.id === beasiswaAktif,
    );

    const ubahKategori = (id: string) => {
        setKategoriAktif(id);

        const programPertama = daftarBeasiswa.find(
            (item) => item.kategori === id,
        );

        if (programPertama) {
            setBeasiswaAktif(programPertama.id);
        }
    };

    return (
        <main className="overflow-hidden bg-[var(--surface)]">
            {/* ==================================================
                HERO
            ================================================== */}

            <section className="relative isolate overflow-hidden bg-[var(--forest)] text-white">
                {/* Background Image */}

                <motion.img
                    src="/gedung/DSC06345.jpg"
                    alt="Gedung Universitas Cendekia Abditama"
                    className="absolute inset-0 z-0 size-full object-cover object-center"
                    initial={{ scale: 1.15 }}
                    animate={{ scale: 1 }}
                    transition={{
                        duration: 3,
                        ease: 'easeOut',
                    }}
                />

                {/* Dark Overlay */}

                <motion.div
                    className="absolute inset-0 z-10 bg-black/65"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ duration: 1.2 }}
                />

                {/* Decorative Pattern */}

                <div className="absolute inset-0 z-10 bg-heritage-pattern opacity-10" />

                {/* Decorative Circle */}

                <div className="absolute -top-32 -right-24 z-10 size-96 rounded-full border border-white/10" />

                <div className="absolute -top-16 -right-10 z-10 size-64 rounded-full border border-white/10" />

                {/* Content */}

                <div className="relative z-20 page-shell section-pad">
                    <motion.div
                        initial={{ opacity: 0, y: 24 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.6 }}
                        className="max-w-3xl"
                    >
                        <motion.div
                            variants={fadeUp}
                            className="mb-6 inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/10 px-4 py-2 backdrop-blur-md"
                        >
                            <Sparkles className="size-4 text-[#D8B66A]" />

                            <span className="eyebrow text-[#E7D5A9] md:text-lg">
                                Beasiswa UCA
                            </span>
                        </motion.div>

                        <h1 className="text-4xl leading-tight font-[var(--font-display)] font-semibold md:text-6xl">
                            Raih kesempatan
                            <span className="block text-[var(--gold)]">
                                melalui beasiswa.
                            </span>
                        </h1>

                        <p className="mt-6 max-w-2xl text-base leading-8 text-white/75 md:text-lg">
                            Temukan berbagai program beasiswa Universitas
                            Cendekia Abditama yang memberikan kesempatan
                            pendidikan bagi calon mahasiswa berprestasi,
                            memiliki keterbatasan ekonomi, dan berbagai latar
                            belakang lainnya.
                        </p>

                        <a
                            href="#daftar-beasiswa"
                            className="mt-9 inline-flex items-center gap-3 rounded-full bg-[var(--gold)] px-7 py-3.5 font-semibold text-[var(--ink)] transition hover:-translate-y-1 hover:shadow-xl md:text-lg"
                        >
                            Jelajahi Beasiswa
                            <ArrowDown size={24} />
                        </a>
                    </motion.div>
                </div>
            </section>

            {/* ==================================================
                INTRO
            ================================================== */}

            <section className="page-shell py-16 md:py-20">
                <div className="grid gap-10 md:grid-cols-[1fr_0.7fr] md:items-end">
                    <div>
                        <span className="eyebrow text-[var(--amber)] md:text-xl">
                            Dukungan Pendidikan
                        </span>

                        <h2 className="mt-4 max-w-2xl text-3xl leading-tight font-[var(--font-display)] text-[var(--ink)] md:text-5xl">
                            Setiap potensi berhak mendapatkan kesempatan.
                        </h2>
                    </div>

                    <p className="leading-8 text-muted-foreground md:text-lg">
                        Universitas Cendekia Abditama menyediakan berbagai
                        program beasiswa sebagai bentuk dukungan terhadap
                        pendidikan. Kenali jenis beasiswa, persyaratan,
                        mekanisme seleksi, serta ketentuan pembiayaan sebelum
                        melakukan pendaftaran.
                    </p>
                </div>

                {/* Highlight */}

                {/* <div className="mt-12 grid gap-4 sm:grid-cols-3">
                    {[
                        {
                            icon: Award,
                            title: 'Apresiasi Prestasi',
                            desc: 'Dukungan bagi mahasiswa berprestasi dan berbakat.',
                        },
                        {
                            icon: HeartHandshake,
                            title: 'Kesempatan Pendidikan',
                            desc: 'Membuka akses pendidikan bagi berbagai latar belakang.',
                        },
                        {
                            icon: GraduationCap,
                            title: 'Masa Depan Cendekia',
                            desc: 'Mendorong lahirnya generasi unggul dan berdaya saing.',
                        },
                    ].map((item, index) => (
                        <motion.div
                            key={item.title}
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ delay: index * 0.1 }}
                            className="rounded-2xl border border-border bg-card p-6"
                        >
                            <div className="flex size-11 items-center justify-center rounded-xl bg-[var(--forest)]/10 text-[var(--forest)]">
                                <item.icon size={22} />
                            </div>

                            <h3 className="mt-5 font-bold text-[var(--ink)]">
                                {item.title}
                            </h3>

                            <p className="mt-2 text-sm leading-7 text-muted-foreground">
                                {item.desc}
                            </p>
                        </motion.div>
                    ))}
                </div> */}
            </section>

            {/* ==================================================
                DAFTAR BEASISWA
            ================================================== */}

            <section
                id="daftar-beasiswa"
                className="page-shell scroll-mt-20 pb-20 md:pb-28"
            >
                {/* Heading */}

                <div className="mb-10">
                    <span className="eyebrow text-[var(--amber)] md:text-xl">
                        Jenis Beasiswa
                    </span>

                    <h2 className="mt-3 text-3xl font-[var(--font-display)] text-[var(--ink)] md:text-4xl">
                        Temukan Beasiswa yang Sesuai
                    </h2>

                    <p className="mt-4 max-w-2xl text-lg leading-8 text-muted-foreground">
                        Pilih kelompok program beasiswa untuk melihat berbagai
                        pilihan bantuan pendidikan yang tersedia di Universitas
                        Cendekia Abditama.
                    </p>
                </div>

                {/* CATEGORY CARDS */}

                <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
                    {kategoriBeasiswa.map((kategori, index) => {
                        const aktif = kategoriAktif === kategori.id;
                        const Icon = kategori.icon;

                        return (
                            <motion.button
                                key={kategori.id}
                                type="button"
                                onClick={() => ubahKategori(kategori.id)}
                                initial={{ opacity: 0, y: 20 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                viewport={{ once: true }}
                                transition={{ delay: index * 0.08 }}
                                aria-pressed={aktif}
                                className={`group relative overflow-hidden rounded-2xl border p-5 text-left transition-all duration-300 ${
                                    aktif
                                        ? 'border-[var(--forest)] bg-[var(--forest)] text-white shadow-xl'
                                        : 'border-border bg-card text-[var(--ink)] hover:-translate-y-1 hover:border-[var(--forest)]/40 hover:shadow-lg'
                                }`}
                            >
                                <div className="flex items-center justify-between">
                                    <div
                                        className={`flex size-11 items-center justify-center rounded-xl ${
                                            aktif
                                                ? 'bg-white/15 text-[var(--gold)]'
                                                : 'bg-[var(--forest)]/10 text-[var(--forest)]'
                                        }`}
                                    >
                                        <Icon size={23} />
                                    </div>

                                    <ChevronRight
                                        size={19}
                                        className={`transition-transform group-hover:translate-x-1 ${
                                            aktif
                                                ? 'text-white'
                                                : 'text-muted-foreground'
                                        }`}
                                    />
                                </div>

                                <h3 className="mt-5 font-normal md:text-xl">
                                    {kategori.nama
                                        .split('Cendekia')
                                        .map((bagian, index, array) => (
                                            <span key={index}>
                                                {bagian}
                                                {index < array.length - 1 && (
                                                    <span className="font-bold text-3xl">
                                                        Cendekia
                                                    </span>
                                                )}
                                            </span>
                                        ))}
                                </h3>

                                <p
                                    className={`mt-2 text-xs leading-6 md:text-lg ${
                                        aktif
                                            ? 'text-white/70'
                                            : 'text-muted-foreground'
                                    }`}
                                >
                                    {kategori.slogan}
                                </p>

                                {aktif && (
                                    <div className="absolute right-0 bottom-0 h-1 w-full bg-[var(--gold)]" />
                                )}
                            </motion.button>
                        );
                    })}
                </div>

                {/* CATEGORY INTRO */}

                {kategoriTerpilih && (
                    <motion.div
                        key={kategoriTerpilih.id}
                        initial={{ opacity: 0, y: 12 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.35 }}
                        className="mt-12 rounded-3xl bg-[var(--ink)] p-7 text-white md:p-10"
                    >
                        <div className="flex flex-col gap-5 sm:flex-row sm:items-center">
                            <div className="flex size-14 shrink-0 items-center justify-center rounded-2xl bg-[var(--gold)] text-[var(--ink)]">
                                <kategoriTerpilih.icon size={28} />
                            </div>

                            <div>
                                <span className="text-xs font-semibold tracking-widest text-[var(--gold)] uppercase md:text-base">
                                    Program Beasiswa
                                </span>

                                <h3 className="mt-1 text-2xl font-[var(--font-display)] font-semibold md:text-3xl">
                                    {kategoriTerpilih.nama}
                                </h3>

                                <p className="mt-1 text-sm text-white/65 md:text-lg">
                                    {kategoriTerpilih.slogan}
                                </p>
                            </div>
                        </div>

                        <p className="mt-6 max-w-3xl text-sm leading-8 text-white/70 md:text-lg">
                            {kategoriTerpilih.deskripsi}
                        </p>
                    </motion.div>
                )}

                {/* SCHOLARSHIP SELECTOR */}

                <div className="mt-12">
                    <div className="mb-6 flex flex-col justify-between gap-3 sm:flex-row sm:items-end">
                        <div>
                            <span className="eyebrow text-[var(--amber)] md:text-lg">
                                Pilihan Program
                            </span>

                            <h3 className="mt-2 text-2xl font-bold text-[var(--ink)]">
                                Daftar Beasiswa
                            </h3>
                        </div>

                        <span className="text-sm text-muted-foreground">
                            {daftarKategoriAktif.length} program tersedia
                        </span>
                    </div>

                    <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
                        {daftarKategoriAktif.map((item, index) => {
                            const aktif = beasiswaAktif === item.id;
                            const Icon = item.icon;

                            return (
                                <motion.button
                                    key={item.id}
                                    type="button"
                                    onClick={() => setBeasiswaAktif(item.id)}
                                    initial={{ opacity: 0, y: 20 }}
                                    animate={{ opacity: 1, y: 0 }}
                                    transition={{ delay: index * 0.07 }}
                                    aria-pressed={aktif}
                                    className={`group flex h-full flex-col rounded-2xl border p-5 text-left transition-all duration-300 ${
                                        aktif
                                            ? 'border-[var(--forest)] bg-[var(--forest)]/5 shadow-md'
                                            : 'border-border bg-card hover:-translate-y-1 hover:border-[var(--forest)]/40 hover:shadow-lg'
                                    }`}
                                >
                                    <div className="flex items-center justify-between">
                                        <div
                                            className={`flex size-11 items-center justify-center rounded-xl ${
                                                aktif
                                                    ? 'bg-[var(--forest)] text-white'
                                                    : 'bg-[var(--forest)]/10 text-[var(--forest)]'
                                            }`}
                                        >
                                            <Icon size={22} />
                                        </div>

                                        {aktif && (
                                            <span className="rounded-full bg-[var(--forest)] px-3 py-1 text-[10px] font-bold text-white">
                                                DIPILIH
                                            </span>
                                        )}
                                    </div>

                                    <h4 className="mt-5 font-bold text-[var(--ink)] md:text-xl">
                                        {item.nama}
                                    </h4>

                                    {item.slogan && (
                                        <p className="mt-2 text-xs leading-6 text-muted-foreground md:text-base">
                                            {item.slogan}
                                        </p>
                                    )}

                                    <div className="mt-auto flex items-center gap-2 pt-5 text-sm font-semibold text-[var(--forest)] md:text-lg">
                                        Lihat Detail
                                        <ArrowRight
                                            size={20}
                                            className="transition-transform group-hover:translate-x-1"
                                        />
                                    </div>
                                </motion.button>
                            );
                        })}
                    </div>
                </div>

                {/* ==================================================
                    SCHOLARSHIP DETAIL
                ================================================== */}

                <AnimatePresence mode="wait">
                    {beasiswaTerpilih && (
                        <motion.div
                            key={beasiswaTerpilih.id}
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            exit={{ opacity: 0, y: -10 }}
                            transition={{ duration: 0.3 }}
                            className="mt-12"
                        >
                            {/* DETAIL HEADER */}

                            <div className="mb-8 overflow-hidden rounded-3xl border border-border bg-card">
                                <div className="relative bg-[var(--forest)] p-7 text-white md:p-10">
                                    <div className="absolute -top-20 -right-10 size-64 rounded-full border border-white/10" />

                                    <div className="absolute -right-5 -bottom-24 size-48 rounded-full border border-white/10" />

                                    <div className="relative z-10 flex flex-col gap-5 sm:flex-row sm:items-center">
                                        <div className="flex size-14 shrink-0 items-center justify-center rounded-2xl bg-white/10 text-[var(--gold)]">
                                            <beasiswaTerpilih.icon size={30} />
                                        </div>

                                        <div>
                                            <span className="text-xs font-semibold tracking-widest text-[var(--gold)] uppercase md:text-lg">
                                                Detail Program Beasiswa
                                            </span>

                                            <h3 className="mt-2 text-2xl font-[var(--font-display)] font-semibold md:text-3xl">
                                                {beasiswaTerpilih.nama}
                                            </h3>

                                            {beasiswaTerpilih.slogan && (
                                                <p className="mt-2 text-sm text-white/65 md:text-lg">
                                                    {beasiswaTerpilih.slogan}
                                                </p>
                                            )}
                                        </div>
                                    </div>

                                    <p className="relative z-10 mt-7 max-w-4xl text-sm leading-8 text-white/75 md:text-lg">
                                        {beasiswaTerpilih.deskripsi}
                                    </p>
                                </div>

                                {/* QUICK INFO */}

                                <div className="grid divide-y divide-border sm:grid-cols-2 sm:divide-x sm:divide-y-0">
                                    <div className="flex items-center gap-3 p-5">
                                        <div className="flex size-10 items-center justify-center rounded-xl bg-[var(--forest)]/10 text-[var(--forest)]">
                                            <FileCheck size={20} />
                                        </div>

                                        <div>
                                            <p className="text-xs text-muted-foreground md:text-xl">
                                                Persyaratan
                                            </p>
                                            <p className="font-semibold text-[var(--ink)] md:text-lg">
                                                {beasiswaTerpilih.persyaratan
                                                    .length > 0
                                                    ? `${beasiswaTerpilih.persyaratan.length} Ketentuan`
                                                    : 'Informasi belum tersedia'}
                                            </p>
                                        </div>
                                    </div>

                                    <div className="flex items-center gap-3 p-5">
                                        <div className="flex size-10 items-center justify-center rounded-xl bg-[var(--gold)]/20 text-[var(--amber)]">
                                            <Wallet size={20} />
                                        </div>

                                        <div>
                                            <p className="text-xs text-muted-foreground md:text-xl">
                                                Pembiayaan
                                            </p>
                                            <p className="font-semibold text-[var(--ink)] md:text-lg">
                                                Sesuai Ketentuan Beasiswa
                                            </p>
                                        </div>
                                    </div>
                                </div>
                            </div>

                            {/* DETAIL CONTENT */}

                            <div className="grid gap-5 lg:grid-cols-2">
                                {beasiswaTerpilih.ketentuanUmum && (
                                    <DetailSection
                                        title="Ketentuan Umum"
                                        icon={ShieldCheck}
                                        items={beasiswaTerpilih.ketentuanUmum}
                                    />
                                )}

                                <DetailSection
                                    title="Persyaratan Pendaftaran"
                                    icon={FileCheck}
                                    items={beasiswaTerpilih.persyaratan}
                                    variant="number"
                                />

                                <DetailSection
                                    title="Mekanisme dan Seleksi"
                                    icon={ScrollText}
                                    items={beasiswaTerpilih.seleksi}
                                    variant="number"
                                />

                                {beasiswaTerpilih.keunggulan && (
                                    <DetailSection
                                        title="Keunggulan Beasiswa"
                                        icon={Star}
                                        items={beasiswaTerpilih.keunggulan}
                                    />
                                )}

                                {beasiswaTerpilih.mekanisme && (
                                    <DetailSection
                                        title="Tahapan Pendaftaran"
                                        icon={ArrowRight}
                                        items={beasiswaTerpilih.mekanisme}
                                        variant="number"
                                    />
                                )}

                                {beasiswaTerpilih.pelaksanaan && (
                                    <div className="rounded-2xl border border-border bg-card p-5 sm:p-7">
                                        <div className="mb-5 flex items-center gap-3">
                                            <div className="flex size-10 items-center justify-center rounded-xl bg-[var(--forest)]/10 text-[var(--forest)]">
                                                <Clock size={20} />
                                            </div>

                                            <h4 className="text-lg font-bold text-[var(--ink)]">
                                                Pelaksanaan
                                            </h4>
                                        </div>

                                        <p className="text-sm leading-8 text-muted-foreground">
                                            {beasiswaTerpilih.pelaksanaan}
                                        </p>
                                    </div>
                                )}
                            </div>

                            {/* PEMBIAYAAN */}

                            {beasiswaTerpilih.pembiayaan && (
                                <div className="mt-5 rounded-2xl border border-[var(--gold)]/40 bg-[var(--gold)]/10 p-6 sm:p-8">
                                    <div className="flex items-start gap-4">
                                        <div className="flex size-11 shrink-0 items-center justify-center rounded-xl bg-[var(--gold)] text-[var(--ink)]">
                                            <Wallet size={22} />
                                        </div>

                                        <div>
                                            <h4 className="font-bold text-[var(--ink)] md:text-xl">
                                                Ketentuan Pembiayaan
                                            </h4>

                                            <p className="mt-3 text-sm leading-8 text-muted-foreground md:text-lg">
                                                {beasiswaTerpilih.pembiayaan}
                                            </p>
                                        </div>
                                    </div>
                                </div>
                            )}

                            {/* CATATAN */}

                            {beasiswaTerpilih.catatan && (
                                <div className="mt-5 rounded-2xl border border-amber-300/50 bg-amber-50 p-6 dark:bg-amber-950/20">
                                    <div className="flex items-start gap-3">
                                        <Sparkles
                                            size={20}
                                            className="mt-1 shrink-0 text-amber-600"
                                        />

                                        <div>
                                            <h4 className="font-bold text-[var(--ink)]">
                                                Catatan Informasi
                                            </h4>

                                            <ul className="mt-3 space-y-2">
                                                {beasiswaTerpilih.catatan.map(
                                                    (catatan, index) => (
                                                        <li
                                                            key={index}
                                                            className="text-sm leading-7 text-muted-foreground"
                                                        >
                                                            {catatan}
                                                        </li>
                                                    ),
                                                )}
                                            </ul>
                                        </div>
                                    </div>
                                </div>
                            )}

                            {/* PROSEDUR */}

                            {beasiswaTerpilih.statusProsedur && (
                                <div className="mt-5 rounded-2xl border border-dashed border-border bg-card p-6 sm:p-8">
                                    <div className="flex items-start gap-4">
                                        <div className="flex size-11 shrink-0 items-center justify-center rounded-xl bg-[var(--forest)]/10 text-[var(--forest)]">
                                            <ScrollText size={22} />
                                        </div>

                                        <div>
                                            <h4 className="font-bold text-[var(--ink)] md:text-lg">
                                                Alur Penerimaan Beasiswa
                                            </h4>

                                            <p className="mt-2 text-sm leading-7 text-muted-foreground md:text-lg">
                                                {
                                                    beasiswaTerpilih.statusProsedur
                                                }
                                            </p>
                                        </div>
                                    </div>
                                </div>
                            )}

                            {/* TAUTAN RESMI */}

                            {beasiswaTerpilih.tautan && (
                                <div className="mt-5 rounded-2xl border border-border bg-card p-6 sm:p-8">
                                    <div className="mb-5 flex items-center gap-3">
                                        <div className="flex size-10 items-center justify-center rounded-xl bg-[var(--forest)]/10 text-[var(--forest)]">
                                            <ExternalLink size={20} />
                                        </div>

                                        <h4 className="text-lg font-bold text-[var(--ink)]">
                                            Tautan Pendaftaran dan Informasi
                                        </h4>
                                    </div>

                                    <div className="flex flex-wrap gap-3">
                                        {beasiswaTerpilih.tautan.map(
                                            (tautan) => (
                                                <a
                                                    key={tautan.url}
                                                    href={tautan.url}
                                                    target="_blank"
                                                    rel="noopener noreferrer"
                                                    className="inline-flex items-center gap-2 rounded-full bg-[var(--forest)] px-5 py-3 text-sm font-semibold text-white transition hover:-translate-y-0.5 hover:bg-[var(--ink)]"
                                                >
                                                    {tautan.label}
                                                    <ArrowUpRight size={16} />
                                                </a>
                                            ),
                                        )}
                                    </div>
                                </div>
                            )}
                        </motion.div>
                    )}
                </AnimatePresence>
            </section>

            {/* ==================================================
                CTA
            ================================================== */}

            <section className="page-shell pb-20">
                <div className="relative overflow-hidden rounded-[2rem] bg-[var(--ink)] px-7 py-12 text-white md:px-14 md:py-16">
                    <div className="absolute -top-20 -right-16 size-64 rounded-full border border-white/10" />

                    <div className="absolute -right-10 -bottom-32 size-72 rounded-full border border-white/10" />

                    <div className="relative max-w-2xl">
                        <span className="eyebrow text-[var(--gold)] md:text-xl">
                            Wujudkan Masa Depan
                        </span>

                        <h2 className="mt-4 text-3xl leading-tight font-[var(--font-display)] md:text-4xl">
                            Jangan lewatkan kesempatan untuk meraih pendidikan
                            terbaik.
                        </h2>

                        <p className="mt-4 leading-8 text-white/65 md:text-lg">
                            Masih memiliki pertanyaan mengenai persyaratan,
                            mekanisme pendaftaran, atau ketentuan beasiswa? Tim
                            Penerimaan Mahasiswa Baru Universitas Cendekia
                            Abditama siap membantu Anda.
                        </p>

                        <a
                            href="/kontak"
                            className="mt-7 inline-flex items-center gap-2 rounded-full bg-[var(--gold)] px-6 py-3 font-semibold text-[var(--ink)] transition hover:-translate-y-1 hover:shadow-xl md:text-lg"
                        >
                            Hubungi Kami
                            <ArrowUpRight size={24} />
                        </a>
                    </div>
                </div>
            </section>
        </main>
    );
}
