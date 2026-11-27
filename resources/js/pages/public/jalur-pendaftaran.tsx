import { useState } from 'react';
import { Link } from '@inertiajs/react';
import {
    ArrowRight,
    ArrowUpRight,
    ArrowLeftRight,
    Check,
    CheckCircle2,
    ChevronDown,
    GraduationCap,
    Laptop,
    Award,
    Wallet,
    FileText,
    MessageCircle,
} from 'lucide-react';
import { AnimatePresence, motion, MotionConfig } from 'motion/react';

// ========================================
// TYPES
// ========================================

type DetailSection = {
    title: string;
    items?: string[];
    description?: string;
};

type ScholarshipDetail = {
    title: string;
    items: string[];
};

type ScholarshipGroupData = {
    title: string;
    description?: string;
    children: ScholarshipDetail[];
};

type AdmissionPath = {
    id: string;
    number: string;
    title: string;
    description: string;
    icon: typeof Laptop;
    sections?: DetailSection[];
    children?: ScholarshipGroupData[];
};

// ========================================
// ANIMATION
// ========================================

const reveal = {
    hidden: {
        opacity: 0,
        y: 30,
    },
    visible: {
        opacity: 1,
        y: 0,
    },
};

// ========================================
// COMPONENT DROPDOWN
// ========================================

function DetailSection({
    title,
    items = [],
}: {
    title: string;
    items?: string[];
}) {
    const [open, setOpen] = useState(false);

    return (
        <div className="border-t border-border">
            <button
                type="button"
                onClick={() => setOpen(!open)}
                aria-expanded={open}
                className="flex w-full items-center justify-between gap-4 py-4 text-left"
            >
                <span className="font-semibold md:text-xl text-foreground">{title}</span>

                <ChevronDown
                    size={19}
                    className={`shrink-0 text-[var(--forest)] transition-transform ${
                        open ? 'rotate-180' : ''
                    }`}
                />
            </button>

            <AnimatePresence initial={false}>
                {open && (
                    <motion.div
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: 'auto', opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{ duration: 0.25 }}
                        className="overflow-hidden"
                    >
                        <div className="space-y-3 pb-5">
                            {items.map((item, index) => (
                                <div
                                    key={index}
                                    className="flex items-start gap-3"
                                >
                                    <CheckCircle2
                                        size={17}
                                        className="mt-1 shrink-0 text-[var(--forest)]"
                                    />

                                    <p className="text-sm leading-7 text-muted-foreground md:text-lg">
                                        {item}
                                    </p>
                                </div>
                            ))}
                        </div>
                    </motion.div>
                )}
            </AnimatePresence>
        </div>
    );
}

function ScholarshipGroup({
    title,
    description,
    children,
}: ScholarshipGroupData) {
    const [open, setOpen] = useState(false);

    return (
        <div className="rounded-lg border border-border bg-background px-5">
            <button
                type="button"
                onClick={() => setOpen(!open)}
                aria-expanded={open}
                className="flex w-full items-center justify-between gap-4 py-5 text-left"
            >
                <div>
                    <h4 className="font-semibold text-foreground">{title}</h4>

                    {description && (
                        <p className="mt-1 text-sm text-muted-foreground">
                            {description}
                        </p>
                    )}
                </div>

                <ChevronDown
                    size={19}
                    className={`shrink-0 text-[var(--forest)] transition-transform ${
                        open ? 'rotate-180' : ''
                    }`}
                />
            </button>

            <AnimatePresence initial={false}>
                {open && (
                    <motion.div
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: 'auto', opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{ duration: 0.25 }}
                        className="overflow-hidden"
                    >
                        <div className="border-t border-border pb-5">
                            {children.map((child) => (
                                <DetailSection
                                    key={child.title}
                                    title={child.title}
                                    items={child.items}
                                />
                            ))}
                        </div>
                    </motion.div>
                )}
            </AnimatePresence>
        </div>
    );
}

const jalurPendaftaran = [
    {
        id: 'tes',
        number: '01',
        title: 'Jalur Tes',
        description:
            'Seleksi penerimaan mahasiswa baru melalui Computer Based Test (CBT).',
        icon: Laptop,
        sections: [
            {
                title: 'Ketentuan Umum',
                items: [
                    'Lulusan SLTA (SMA/SMK/MA/PAKET C).',
                    'Dapat memilih maksimal 5 program studi untuk jenjang Sarjana.',
                    'Ujian dilaksanakan secara daring melalui https://uca.ecampuz.com/eadmisi/ atau langsung di kampus.',
                    'Materi ujian meliputi Tes Potensi Akademik, Bahasa Indonesia, Bahasa Inggris, Matematika, Pengetahuan Umum, dan Pengetahuan Agama.',
                    'Tes wajib diikuti oleh seluruh calon mahasiswa yang memilih jalur ini.',
                ],
            },
            {
                title: 'Jadwal Pelaksanaan',
                items: [
                    'Pelaksanaan setiap Senin sampai Jumat.',
                    'Sesi I: Pukul 09.00 WIB.',
                    'Sesi II: Pukul 13.00 WIB.',
                    'Peserta diharapkan hadir 30 menit sebelum ujian.',
                ],
            },
            {
                title: 'Prosedur Pendaftaran',
                items: [
                    'Mendaftar melalui https://uca.ecampuz.com/eadmisi/.',
                    'Membayar biaya seleksi/formulir melalui nomor Virtual Account (VA).',
                    'Mengisi formulir dan mengunggah dokumen persyaratan.',
                    'Mengikuti ujian seleksi.',
                    'Melihat pengumuman hasil seleksi melalui sistem PMB.',
                    'Membayar biaya kuliah melalui nomor VA.',
                    'Melakukan registrasi ulang.',
                    'Mengikuti perkuliahan.',
                ],
            },
            {
                title: 'Ketentuan Seleksi',
                items: [
                    'Calon mahasiswa telah mengikuti tes secara daring atau di kampus.',
                    'Tim verifikasi melakukan penilaian hasil tes.',
                    'Tim verifikasi memberikan rekomendasi hasil seleksi.',
                    'Pengumuman hasil seleksi maksimal 1 hari kerja.',
                    'Registrasi maksimal 14 hari setelah dinyatakan diterima.',
                ],
            },
            {
                title: 'Ketentuan Pembiayaan',
                items: [
                    'Ketentuan pembiayaan mengikuti SK Rektor tentang Biaya Kuliah Universitas Cendekia Abditama.',
                ],
            },
        ],
    },
    {
        id: 'raport',
        number: '02',
        title: 'Jalur Rapor / Siswa Berprestasi',
        description:
            'Seleksi penerimaan mahasiswa baru berdasarkan penilaian nilai rapor selama menempuh pendidikan di sekolah.',
        icon: Award,
        sections: [
            {
                title: 'Ketentuan Umum',
                items: [
                    'Lulusan SLTA (SMA/SMK/MA/PAKET C) tahun 2026 atau 2027.',
                    'Tidak pernah tinggal kelas selama sekolah.',
                    'Nilai rata-rata rapor semester 1–5 minimal 85.',
                    'Khusus program studi S1 Keperawatan, nilai rata-rata minimal 90.',
                    'Dapat memilih maksimal 5 program studi untuk jenjang Sarjana.',
                ],
            },
            {
                title: 'Prosedur Pendaftaran',
                items: [
                    'Mendaftar melalui https://uca.ecampuz.com/eadmisi/.',
                    'Membayar biaya seleksi/formulir melalui nomor VA.',
                    'Mengisi formulir dan mengunggah nilai rapor serta dokumen persyaratan.',
                    'Menunggu proses verifikasi dan penentuan hasil seleksi.',
                    'Melihat pengumuman hasil seleksi.',
                    'Membayar biaya kuliah melalui nomor VA.',
                    'Melakukan registrasi ulang.',
                    'Mengikuti perkuliahan.',
                ],
            },
            {
                title: 'Ketentuan Seleksi',
                items: [
                    'Calon mahasiswa menyerahkan seluruh dokumen persyaratan.',
                    'Tim verifikasi melakukan penilaian dokumen.',
                    'Tim verifikasi memberikan rekomendasi hasil seleksi (lulus atau tidak).',
                    'Pengumuman maksimal 7 hari kerja sejak dokumen diunggah.',
                    'Registrasi maksimal 14 hari setelah dinyatakan diterima.',
                ],
            },
            {
                title: 'Ketentuan Pembiayaan',
                items: [
                    'Ketentuan pembiayaan mengikuti SK Rektor tentang Biaya Kuliah Universitas Cendekia Abditama.',
                ],
            },
        ],
    },
    {
        id: 'beasiswa',
        number: '03',
        title: 'Jalur Beasiswa',
        description:
            'Program bantuan pendidikan untuk membebaskan atau meringankan biaya kuliah berdasarkan kriteria tertentu.',
        icon: Wallet,
        children: [
            {
                title: 'Beasiswa Insan Berprestasi',
                description: 'Mengukir Prestasi, Menginspirasi Negeri.',
                children: [
                    {
                        title: 'Prestasi Nonakademik',
                        items: [
                            'Lulusan SLTA tahun 2026 atau 2027.',
                            'Memiliki penghargaan minimal tingkat Kabupaten/Kota.',
                            'Melampirkan sertifikat/piagam yang mencantumkan identitas peserta, penyelenggara, tingkat kompetisi, dan tahun.',
                            'Tim verifikasi melakukan penilaian dokumen.',
                            'Pengumuman maksimal 14 hari kerja sejak dokumen diunggah.',
                            'Registrasi maksimal 14 hari setelah dinyatakan diterima.',
                            'Pembiayaan mengikuti SK Rektor tentang Biaya Kuliah UCA.',
                        ],
                    },
                    {
                        title: 'Tahfidz',
                        items: [
                            'Lulusan SLTA tahun 2026 atau 2027.',
                            'Nilai rapor semester 1–5 minimal 75.',
                            'Memiliki hafalan Al-Qur’an minimal 5 juz.',
                            'Melampirkan sertifikat, syahadah, atau surat keterangan hafalan.',
                            'Mengikuti tes hafalan oleh tim penguji.',
                            'Mengisi asesmen diri jalur Tahfidz.',
                            'Tim penguji memberikan rekomendasi kelulusan.',
                            'Pembiayaan mengikuti SK Rektor tentang Biaya Kuliah UCA.',
                        ],
                    },
                    {
                        title: 'Yatim',
                        items: [
                            'Lulusan SLTA tahun 2026 atau 2027.',
                            'Nilai rapor semester 1–5 minimal 75.',
                            'Melampirkan surat keterangan kematian orang tua dari kelurahan/desa.',
                            'Melampirkan surat keterangan tidak mampu.',
                            'Melampirkan surat penghasilan orang tua (Ibu) bermaterai.',
                            'Melampirkan Kartu Keluarga terbaru.',
                            'Dokumen diverifikasi oleh tim PMB.',
                            'Pembiayaan mengikuti SK Rektor tentang Biaya Kuliah UCA.',
                        ],
                    },
                ],
            },
            {
                title: 'Beasiswa Asa Cendekia',
                description: 'Merawat Harapan, Mewujudkan Masa Depan.',
                children: [
                    {
                        title: 'Kartu Indonesia Pintar Kuliah (KIP-K)',
                        items: [
                            'Lulusan SLTA tiga tahun terakhir (2025, 2026, 2027).',
                            'Belum pernah terdaftar di perguruan tinggi lain.',
                            'Memiliki potensi akademik baik dan keterbatasan ekonomi.',
                            'Memiliki akun KIP-Kuliah Kemendiktisaintek.',
                            'Tidak sedang menerima beasiswa lain dari APBN/APBD.',
                            'Terdaftar dalam DTSEN desil 1–4.',
                            'Mendaftar melalui https://kip-kuliah.kemdiktisaintek.go.id/.',
                            'Melengkapi formulir dan dokumen pendukung.',
                            'Melanjutkan pendaftaran melalui sistem PMB UCA.',
                        ],
                    },
                    {
                        title: 'Tangerang Gemilang (TANGGEM)',
                        items: [
                            'Khusus putra-putri daerah Kabupaten Tangerang.',
                            'Terdaftar dalam DTSEN desil 1–4.',
                            'Terbuka bagi calon mahasiswa baru, mahasiswa aktif, dan mahasiswa semester akhir.',
                            'Memiliki KTP/KK Kabupaten Tangerang.',
                            'Siswa kelas 12 atau lulusan tahun berjalan.',
                            'Usia maksimal 20 tahun.',
                            'Mendaftar melalui https://beasiswa.tangerangkab.go.id/.',
                            'Pelaksanaan mengikuti ketentuan Pemerintah Kabupaten Tangerang.',
                        ],
                    },
                    {
                        title: 'Corporate Social Responsibility (CSR)',
                        items: [
                            'Program bantuan pendidikan dari perusahaan sebagai bentuk tanggung jawab sosial dan lingkungan.',
                            'Ketentuan dan persyaratan mengikuti kebijakan perusahaan penyelenggara.',
                            'Mekanisme pendaftaran dan seleksi mengikuti ketentuan program CSR.',
                        ],
                    },
                ],
            },
            {
                title: 'Beasiswa Guru Nusantara',
                description: 'Mencerdaskan Pendidik, Memajukan Negeri.',
                children: [
                    {
                        title: 'Persyaratan dan Ketentuan',
                        items: [
                            'Berlaku di semua program studi kecuali Fakultas Ilmu Kesehatan dan Magister Pendidikan Agama Islam.',
                            'Aktif bekerja sebagai guru tetap di SD/SMP/SMA/SMK/MA atau sederajat.',
                            'Memiliki masa kerja minimal 1 tahun.',
                            'Melampirkan SK pengangkatan sebagai guru.',
                            'Dokumen diverifikasi oleh tim PMB.',
                            'Hasil seleksi ditetapkan berdasarkan rekomendasi tim verifikasi.',
                            'Pembiayaan mengikuti SK Rektor tentang Biaya Kuliah UCA.',
                        ],
                    },
                ],
            },
            {
                title: 'Beasiswa Insan Cendekia (Internal YIV)',
                description:
                    'Beasiswa bagi keluarga besar Yayasan Islamic Village.',
                children: [
                    {
                        title: 'Persyaratan dan Ketentuan',
                        items: [
                            'Berlaku di semua program studi kecuali Fakultas Ilmu Kesehatan.',
                            'Lulusan sekolah Yayasan Islamic Village dalam tiga tahun terakhir.',
                            'Karyawan Yayasan Islamic Village dibuktikan dengan SK pengangkatan.',
                            'Keluarga alumni Universitas Cendekia Abditama.',
                            'Dokumen diverifikasi oleh tim PMB.',
                            'Hasil seleksi ditetapkan berdasarkan rekomendasi tim verifikasi.',
                            'Pembiayaan mengikuti SK Rektor tentang Biaya Kuliah UCA.',
                        ],
                    },
                ],
            },
        ],
    },
    {
        id: 'pindahan',
        number: '04',
        title: 'Jalur Pindahan',
        description:
            'Penerimaan mahasiswa yang melakukan perpindahan dari perguruan tinggi lain dengan membawa sejumlah SKS yang telah diperoleh.',
        icon: ArrowLeftRight,
        sections: [
            {
                title: 'Ketentuan Umum',
                items: [
                    'Dapat menerima mahasiswa pindahan dari program studi yang berbeda, baik dari perguruan tinggi negeri maupun swasta.',
                    'Mahasiswa harus terdaftar di PDDIKTI dan berstatus aktif.',
                    'Jalur pindahan tidak berlaku untuk program studi K3, Robotika dan Kecerdasan Buatan, Profesi, dan Magister Pendidikan Agama Islam.',
                    'Ketentuan yang belum diatur dikembalikan kepada masing-masing fakultas.',
                ],
            },
            {
                title: 'Persyaratan Akademik',
                items: [
                    'Masih dalam batas masa studi dan tidak berstatus Drop Out (DO).',
                    'Masa studi di perguruan tinggi asal tidak lebih dari 5 semester.',
                    'Telah menjalani minimal 2 semester dengan IPK minimal 3,00.',
                    'Jumlah SKS yang diperoleh minimal n × 12 SKS (n adalah jumlah semester yang ditempuh).',
                    'Transkrip nilai tidak memiliki nilai D dan E.',
                    'Wajib mengikuti tes yang ditentukan fakultas apabila diperlukan.',
                ],
            },
            {
                title: 'Persyaratan Administrasi',
                items: [
                    'Transkrip nilai akademik.',
                    'Surat rekomendasi atau surat keterangan pindah dari perguruan tinggi/fakultas asal.',
                    'Keterangan status terakhir mahasiswa.',
                    'Surat akreditasi program studi dari perguruan tinggi asal.',
                    'Bukti terdaftar di PDDIKTI berupa screenshot.',
                    'Membayar biaya pendaftaran.',
                ],
            },
        ],
    },
];

// ========================================
// MAIN COMPONENT
// ========================================

export default function JalurPendaftaran() {
    const [openJalur, setOpenJalur] = useState<string | null>(null);
    return (
        <MotionConfig reducedMotion="user">
            <main className="public-theme overflow-hidden bg-background text-foreground">
                {/* =================================
                    HERO SECTION
                ================================= */}

                <section className="relative isolate overflow-hidden bg-[var(--forest)] text-white">
                    <motion.img
                        src="/gedung/DSC06345.jpg"
                        alt="Gedung Universitas Cendekia Abditama"
                        className="absolute inset-0 -z-20 size-full object-cover object-center"
                        initial={{ scale: 1.15 }}
                        animate={{ scale: 1 }}
                        transition={{
                            duration: 3,
                            ease: 'easeOut',
                        }}
                    />

                    <motion.div
                        className="absolute inset-0 -z-10 bg-black/75"
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        transition={{ duration: 1.2 }}
                    />

                    <div className="absolute inset-0 -z-10 bg-heritage-pattern opacity-20" />

                    <motion.div
                        className="absolute -top-40 -right-40 -z-10 size-[500px] rounded-full bg-[#D8B66A]/15 blur-[100px]"
                        animate={{
                            x: [0, -30, 0],
                            y: [0, 25, 0],
                        }}
                        transition={{
                            duration: 9,
                            repeat: Infinity,
                            ease: 'easeInOut',
                        }}
                    />

                    <div className="page-shell section-pad">
                        <div className="grid items-center gap-14 lg:grid-cols-[1.1fr_0.9fr]">
                            <motion.div
                                initial="hidden"
                                animate="visible"
                                variants={reveal}
                                transition={{ duration: 0.7 }}
                            >
                                <div className="inline-flex items-center gap-3 rounded-full border border-white/20 bg-white/10 px-4 py-2">
                                    <span className="size-2 rounded-full bg-[var(--gold)]" />

                                    <span className="text-xs md:text-lg font-semibold tracking-[0.16em] text-white/80 uppercase">
                                        Penerimaan Mahasiswa Baru
                                    </span>
                                </div>

                                <h1 className="mt-8 max-w-2xl text-4xl leading-[1.12] font-[var(--font-display)] font-semibold sm:text-5xl lg:text-6xl">
                                    Satu Langkah Menuju{' '}
                                    <span className="text-[var(--gold)]">
                                        Masa Depan
                                    </span>{' '}
                                    yang Lebih Baik.
                                </h1>

                                <p className="mt-7 max-w-xl text-base md:text-xl leading-8 text-white/70 sm:text-lg">
                                    Temukan jalur penerimaan mahasiswa baru yang
                                    sesuai dengan potensi dan impianmu. Mulai
                                    perjalanan akademikmu bersama Universitas
                                    Cendekia Abditama.
                                </p>

                                <div className="mt-9 flex flex-wrap gap-4">
                                    <a
                                        href="#pilihan-jalur"
                                        className="inline-flex items-center gap-3 rounded-md bg-[var(--gold)] px-6 py-3.5 text-sm font-bold text-[var(--forest)] transition hover:bg-white"
                                    >
                                        Temukan Jalurmu
                                        <ArrowRight size={18} />
                                    </a>

                                    <a
                                        href="#alur-pendaftaran"
                                        className="inline-flex items-center gap-3 rounded-md border border-white/30 px-6 py-3.5 text-sm font-semibold text-white transition hover:bg-white/10"
                                    >
                                        Pelajari Alur
                                        <ArrowUpRight size={18} />
                                    </a>
                                </div>
                            </motion.div>

                            <motion.div
                                initial={{
                                    opacity: 0,
                                    scale: 0.9,
                                }}
                                animate={{
                                    opacity: 1,
                                    scale: 1,
                                }}
                                transition={{
                                    duration: 0.8,
                                    delay: 0.2,
                                }}
                                className="relative mx-auto w-full max-w-md"
                            >
                                <div className="absolute inset-0 rotate-6 rounded-[2rem] border border-[var(--gold)]/30" />

                                <div className="relative overflow-hidden rounded-[2rem] border border-white/15 bg-white/[0.06] p-8 backdrop-blur-sm sm:p-10">
                                    <div className="relative flex min-h-[19rem] flex-col justify-between">
                                        <div>
                                            <div className="flex size-16 items-center justify-center rounded-2xl bg-[var(--gold)] text-[var(--forest)]">
                                                <GraduationCap size={34} />
                                            </div>

                                            <p className="mt-8 text-sm font-medium tracking-[0.2em] text-white/50 uppercase">
                                                Your Journey Starts Here
                                            </p>

                                            <h2 className="mt-3 text-4xl leading-tight font-[var(--font-display)] font-semibold text-white">
                                                Raih Impian,
                                                <br />
                                                Bangun Masa Depan.
                                            </h2>
                                        </div>

                                        <div className="mt-10 flex items-center justify-between border-t border-white/15 pt-6">
                                            <div>
                                                <p className="text-xs text-white/50">
                                                    Mulai perjalananmu
                                                </p>

                                                <p className="mt-1 font-semibold text-[var(--gold)]">
                                                    Bersama Kami
                                                </p>
                                            </div>

                                            <div className="float-soft flex size-12 items-center justify-center rounded-full border border-[var(--gold)]/40 text-[var(--gold)]">
                                                <ArrowUpRight size={23} />
                                            </div>
                                        </div>
                                    </div>
                                </div>
                            </motion.div>
                        </div>
                    </div>
                </section>

                <section className="section-pad">
                    <div className="page-shell">
                        <div>
                            <div className="mb-10 text-center">
                                <span className="text-sm md:text-xl font-semibold text-[var(--forest)]">
                                    PILIHAN PENDAFTARAN
                                </span>

                                <h2 className="mt-3 text-3xl font-[var(--font-display)] font-semibold">
                                    Temukan Jalur yang Tepat
                                </h2>

                                <p className="mt-4 leading-7 text-muted-foreground md:text-xl">
                                    Informasi lengkap setiap jalur tersedia di
                                    dalam menu berikut.
                                </p>
                            </div>

                            <div className="space-y-4">
                                {jalurPendaftaran.map((jalur) => {
                                    const Icon = jalur.icon;
                                    const isOpen = openJalur === jalur.id;

                                    return (
                                        <motion.article
                                            key={jalur.id}
                                            layout
                                            className={`overflow-hidden rounded-xl border bg-card transition-colors ${
                                                isOpen
                                                    ? 'border-[var(--forest)]/40 shadow-md'
                                                    : 'border-border'
                                            }`}
                                        >
                                            <button
                                                type="button"
                                                onClick={() =>
                                                    setOpenJalur(
                                                        isOpen
                                                            ? null
                                                            : jalur.id,
                                                    )
                                                }
                                                aria-expanded={isOpen}
                                                className="flex w-full items-center gap-5 p-5 text-left sm:p-7"
                                            >
                                                <div className="flex size-14 shrink-0 items-center justify-center rounded-xl bg-[var(--forest)] text-[var(--gold)]">
                                                    <Icon size={25} />
                                                </div>

                                                <div className="min-w-0 flex-1">
                                                    <span className="text-xs md:text-base font-bold tracking-widest text-[var(--gold)]">
                                                        JALUR {jalur.number}
                                                    </span>

                                                    <h3 className="mt-1 md:text-xl font-semibold sm:text-xl">
                                                        {jalur.title}
                                                    </h3>

                                                    <p className="mt-2 text-sm md:text-lg leading-6 text-muted-foreground">
                                                        {jalur.description}
                                                    </p>
                                                </div>

                                                <ChevronDown
                                                    size={22}
                                                    className={`shrink-0 text-[var(--forest)] transition-transform duration-300 ${
                                                        isOpen
                                                            ? 'rotate-180'
                                                            : ''
                                                    }`}
                                                />
                                            </button>

                                            <AnimatePresence initial={false}>
                                                {isOpen && (
                                                    <motion.div
                                                        initial={{
                                                            height: 0,
                                                            opacity: 0,
                                                        }}
                                                        animate={{
                                                            height: 'auto',
                                                            opacity: 1,
                                                        }}
                                                        exit={{
                                                            height: 0,
                                                            opacity: 0,
                                                        }}
                                                        transition={{
                                                            duration: 0.3,
                                                        }}
                                                        className="overflow-hidden"
                                                    >
                                                        <div className="border-t border-border bg-[var(--surface)] px-5 py-5 sm:px-7">
                                                            {jalur.sections && (
                                                                <div className="divide-y-0">
                                                                    {jalur.sections.map(
                                                                        (
                                                                            section,
                                                                        ) => (
                                                                            <DetailSection
                                                                                key={
                                                                                    section.title
                                                                                }
                                                                                title={
                                                                                    section.title
                                                                                }
                                                                                items={
                                                                                    section.items
                                                                                }
                                                                            />
                                                                        ),
                                                                    )}
                                                                </div>
                                                            )}

                                                            {jalur.children && (
                                                                <div className="space-y-4">
                                                                    {jalur.children.map(
                                                                        (
                                                                            group,
                                                                        ) => (
                                                                            <ScholarshipGroup
                                                                                key={
                                                                                    group.title
                                                                                }
                                                                                title={
                                                                                    group.title
                                                                                }
                                                                                description={
                                                                                    group.description
                                                                                }
                                                                                children={
                                                                                    group.children
                                                                                }
                                                                            />
                                                                        ),
                                                                    )}
                                                                </div>
                                                            )}
                                                        </div>
                                                    </motion.div>
                                                )}
                                            </AnimatePresence>
                                        </motion.article>
                                    );
                                })}
                            </div>
                        </div>
                    </div>
                </section>

                {/* =================================
                    GENERAL DOCUMENTS
                ================================= */}

                <section className="bg-[var(--surface)] section-pad">
                    <div className="page-shell">
                        <div className="grid items-center gap-12 lg:grid-cols-2">
                            <motion.div
                                initial="hidden"
                                whileInView="visible"
                                viewport={{ once: true }}
                                variants={reveal}
                                transition={{ duration: 0.6 }}
                            >
                                <span className="eyebrow text-[var(--forest)] md:text-xl">
                                    Persiapan Pendaftaran
                                </span>

                                <h2 className="mt-5 text-3xl leading-tight font-[var(--font-display)] font-semibold sm:text-4xl">
                                    Persiapkan Dokumen Pendaftaranmu
                                </h2>

                                <p className="mt-5 leading-8 text-muted-foreground md:text-lg">
                                    Pastikan seluruh dokumen persyaratan telah
                                    dipersiapkan sebelum melakukan pendaftaran.
                                    Dokumen tambahan dapat berbeda sesuai dengan
                                    jalur penerimaan yang dipilih.
                                </p>

                                <div className="mt-8 space-y-4">
                                    {[
                                        'Ijazah terakhir atau Surat Keterangan Lulus (SKL).',
                                        'Kartu Tanda Penduduk (KTP) atau identitas diri.',
                                        'Kartu Keluarga (KK).',
                                        'Pas foto terbaru.',
                                        'Dokumen tambahan sesuai jalur pendaftaran.',
                                    ].map((item) => (
                                        <div
                                            key={item}
                                            className="flex items-start gap-3"
                                        >
                                            <div className="mt-0.5 flex size-6 shrink-0 items-center justify-center rounded-full bg-[var(--forest)]/10 text-[var(--forest)]">
                                                <Check size={15} />
                                            </div>

                                            <span className="text-sm md:text-lg leading-7 text-muted-foreground">
                                                {item}
                                            </span>
                                        </div>
                                    ))}
                                </div>
                            </motion.div>

                            <motion.div
                                initial={{
                                    opacity: 0,
                                    x: 30,
                                }}
                                whileInView={{
                                    opacity: 1,
                                    x: 0,
                                }}
                                viewport={{ once: true }}
                                transition={{ duration: 0.7 }}
                                className="relative"
                            >
                                <div className="absolute -inset-4 rounded-xl bg-[var(--forest)]/5" />

                                <div className="relative rounded-xl border border-border bg-card p-8 shadow-sm sm:p-10">
                                    <div className="flex size-16 items-center justify-center rounded-2xl bg-[var(--forest)] text-[var(--gold)]">
                                        <FileText size={32} />
                                    </div>

                                    <h3 className="mt-7 text-2xl font-[var(--font-display)] font-semibold">
                                        Lengkapi Persyaratanmu
                                    </h3>

                                    <p className="mt-4 text-sm md:text-lg leading-7 text-muted-foreground">
                                        Seluruh dokumen dapat diunggah melalui
                                        sistem pendaftaran online setelah calon
                                        mahasiswa berhasil membuat akun dan
                                        melengkapi data pendaftaran.
                                    </p>

                                    <a
                                        href="https://uca.ecampuz.com/eadmisi/"
                                        target="_blank"
                                        rel="noopener noreferrer"
                                        className="mt-8 inline-flex items-center gap-3 font-bold text-[var(--forest)] transition hover:text-[var(--gold)]"
                                    >
                                        Kunjungi Sistem PMB
                                        <ArrowUpRight size={18} />
                                    </a>
                                </div>
                            </motion.div>
                        </div>
                    </div>
                </section>

                {/* =================================
                    CTA SECTION
                ================================= */}

                <section className="section-pad">
                    <div className="page-shell">
                        <motion.div
                            initial={{
                                opacity: 0,
                                y: 25,
                            }}
                            whileInView={{
                                opacity: 1,
                                y: 0,
                            }}
                            viewport={{ once: true }}
                            transition={{ duration: 0.6 }}
                            className="relative overflow-hidden rounded-xl bg-[var(--forest)] px-6 py-16 text-center text-white sm:px-12 sm:py-20"
                        >
                            <div className="absolute inset-0 bg-heritage-pattern opacity-20" />

                            <div className="absolute -top-20 -right-20 size-64 rounded-full bg-[var(--gold)]/10 blur-3xl" />

                            <div className="relative mx-auto max-w-2xl">
                                <span className="eyebrow text-[var(--gold)] md:text-xl">
                                    Your Future Starts Here
                                </span>

                                <h2 className="mt-5 text-3xl leading-tight font-[var(--font-display)] font-semibold sm:text-5xl">
                                    Saatnya Mewujudkan
                                    <br />
                                    Impianmu!
                                </h2>

                                <p className="mt-6 md:text-xl leading-8 text-white/70 text-base">
                                    Jangan lewatkan kesempatan untuk melanjutkan
                                    pendidikan dan mengembangkan potensi dirimu.
                                    Mulai langkah pertamamu bersama Universitas
                                    Cendekia Abditama.
                                </p>

                                <div className="mt-9 flex flex-wrap justify-center gap-4">
                                    <a
                                        href="https://uca.ecampuz.com/eadmisi/"
                                        target="_blank"
                                        rel="noopener noreferrer"
                                        className="inline-flex items-center gap-3 rounded-md bg-[var(--gold)] px-7 py-3.5 text-sm md:text-xl font-bold text-[var(--forest)] transition hover:bg-white"
                                    >
                                        Daftar Sekarang
                                        <ArrowRight size={24} />
                                    </a>

                                    <Link
                                        href="/kontak"
                                        className="inline-flex items-center gap-3 rounded-md border border-white/30 px-7 py-3.5 text-sm md:text-xl font-semibold text-white transition hover:bg-white/10"
                                    >
                                        <MessageCircle size={24} />
                                        Hubungi Kami
                                    </Link>
                                </div>
                            </div>
                        </motion.div>
                    </div>
                </section>
            </main>
        </MotionConfig>
    );
}
