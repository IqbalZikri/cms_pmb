import { Berita } from '@/types/berita';
import { JalurPendaftaran } from '@/types/jalur-pendaftaran';
import { Prodi } from '@/types/prodi';
import { Tahap, TahapRegistrasi } from '@/types/tahap-registrasi';
import { Head, Link } from '@inertiajs/react';
import {
    AnimatePresence,
    motion,
    useReducedMotion,
    type PanInfo,
} from 'motion/react';
import { BookOpen, ClipboardList } from 'lucide-react';
import {
    Fragment,
    useCallback,
    useEffect,
    useRef,
    useState,
    type ReactNode,
} from 'react';
import { Fakultas } from '@/types/fakultas';
import fakultasUrl from '@/routes/fakultas';
import { ProgramAkademik } from '@/types/program-akademik';
import PageBackground from '@/components/page-background';
import { Beasiswa } from '@/types/beasiswa';

const JUDUL = 'PMB UCA'; // TODO: sesuaikan nama singkat kampus
const SUBJUDUL = 'Sistem Informasi Penerimaan Mahasiswa Baru';
const NAMA_KAMPUS = 'Universitas Cendekia Abditama';
const WA_NUMBER = '6285810279040';
const WA_LINK = `https://wa.me/${WA_NUMBER}?text=${encodeURIComponent('Halo, saya ingin bertanya tentang PMB.')}`;
const VIDEO_SRC = '/Profil_UCA_2025.mp4';
const DAFTAR_URL = 'https://uca.ecampuz.com/eadmisi/';
const PERIODE_AKADEMIK = 'Gasal 2027/2028';

type StatusJalur = 'dibuka' | 'segera' | 'ditutup';

interface JalurJadwal {
    nama: string;
    mulai: string; // format YYYY-MM-DD
    selesai: string;
}

interface GrupJadwal {
    jenjang: string;
    icon: string; // nama ikon di ICONS
    jalur: JalurJadwal[];
}

const jadwalPendaftaran: GrupJadwal[] = [
    {
        jenjang: 'Sarjana',
        icon: 'cap',
        jalur: [
            { nama: 'TES', mulai: '2026-12-01', selesai: '2027-08-31' },
            { nama: 'RAPORT', mulai: '2027-01-01', selesai: '2027-08-31' },
            { nama: 'PINDAHAN', mulai: '2026-12-01', selesai: '2027-08-31' },
            { nama: 'BEASISWA*', mulai: '2027-01-01', selesai: '2027-08-31' },
            { nama: 'RPL-TK', mulai: '2026-12-01', selesai: '2027-08-31' },
            { nama: 'PRL-PK', mulai: '2026-12-01', selesai: '2027-08-31' },
        ],
    },
    {
        jenjang: 'Profesi',
        icon: 'briefcase',
        jalur: [
            { nama: 'TES', mulai: '2026-12-01', selesai: '2027-06-30' },
            { nama: 'PINDAHAN', mulai: '2026-12-01', selesai: '2027-06-30' },
        ],
    },
    {
        jenjang: 'Magister',
        icon: 'book',
        jalur: [
            { nama: 'TES', mulai: '2026-12-01', selesai: '2027-08-31' },
            { nama: 'BEASISWA*', mulai: '2026-12-01', selesai: '2027-08-31' },
        ],
    },
];

const formatTanggal = (iso: string) =>
    new Intl.DateTimeFormat('id-ID', {
        day: '2-digit',
        month: 'long',
        year: 'numeric',
        timeZone: 'UTC',
    }).format(new Date(iso));

const hitungStatus = (mulai: string, selesai: string): StatusJalur => {
    const now = Date.now();
    if (now < new Date(mulai).getTime()) return 'segera';
    if (now > new Date(`${selesai}T23:59:59`).getTime()) return 'ditutup';
    return 'dibuka';
};

const hitungProgress = (mulai: string, selesai: string) => {
    const a = new Date(mulai).getTime();
    const b = new Date(selesai).getTime();
    return Math.min(100, Math.max(0, ((Date.now() - a) / (b - a)) * 100));
};

const STATUS_STYLE: Record<
    StatusJalur,
    { label: string; badge: string; dot: string; bar: string }
> = {
    dibuka: {
        label: 'Dibuka',
        badge: 'bg-[#0f7134]/10 text-[#0f7134]',
        dot: 'bg-[#0f7134]',
        bar: 'bg-[#0f7134]',
    },
    segera: {
        label: 'Segera',
        badge: 'bg-[#ffb652]/25 text-[#8a4a00]',
        dot: 'bg-[#c96517]',
        bar: 'bg-[#c96517]',
    },
    ditutup: {
        label: 'Ditutup',
        badge: 'bg-neutral-200 text-neutral-600',
        dot: 'bg-neutral-400',
        bar: 'bg-neutral-400',
    },
};

interface Props {
    fakultas: Fakultas[];
    berita: Berita[];
    jalurPendaftaran: JalurPendaftaran[];
    tahapRegistrasi: TahapRegistrasi;
    programAkademik: ProgramAkademik[];
    beasiswa: Beasiswa[];
}

const slides = ['/hero/hero1.jpeg', '/hero/hero2.jpeg', '/hero/hero3.jpeg'];

const faq = [
    {
        q: 'Siapa saja yang bisa mendaftar?',
        a: 'Lulusan SMA/SMK/sederajat, lulusan baru maupun tahun sebelumnya, serta mahasiswa pindahan dari perguruan tinggi lain.',
    },
    {
        q: 'Berkas apa saja yang harus disiapkan?',
        a: 'Umumnya fotokopi ijazah atau SKL, rapor, KTP/KK, dan pas foto. Syarat lengkap bisa berbeda tiap jalur, lihat di portal pendaftaran.',
    },
    {
        q: 'Berapa biaya kuliah?',
        a: 'Rincian biaya tiap program studi tersedia di portal dan bisa ditanyakan langsung ke panitia lewat WhatsApp.',
    },
    {
        q: 'Apakah ada kelas karyawan?',
        a: 'Hubungi panitia PMB untuk informasi kelas dan jadwal perkuliahan yang tersedia.',
    },
    {
        q: 'Bagaimana kalau saya kesulitan mengisi formulir?',
        a: 'Hubungi panitia lewat WhatsApp. Tim kami akan membantu langkah demi langkah.',
    },
];

const DURASI = 5000;

const slideVariants = {
    enter: (dir: number) => ({ x: dir > 0 ? '100%' : '-100%' }),
    center: { x: 0 },
    exit: (dir: number) => ({ x: dir > 0 ? '-100%' : '100%' }),
};

const ICONS: Record<string, string> = {
    book: 'M4 19.5A2.5 2.5 0 0 1 6.5 17H20V3H6.5A2.5 2.5 0 0 0 4 5.5v14zM20 17v4H6.5A2.5 2.5 0 0 1 4 18.5',
    users: 'M17 21v-2a4 4 0 0 0-4-4H7a4 4 0 0 0-4 4v2M10 11a4 4 0 1 0 0-8 4 4 0 0 0 0 8zM21 21v-2a4 4 0 0 0-3-3.87M16 3.13a4 4 0 0 1 0 7.75',
    briefcase: 'M3 7h18v13H3zM8 7V4h8v3M3 13h18',
    building:
        'M4 21V3h10v18M14 9h6v12M8 7h2M8 11h2M8 15h2M17 13h0M17 17h0M2 21h20',
    check: 'M5 12l5 5L20 7',
    plus: 'M12 5v14M5 12h14',
    left: 'M15 18l-6-6 6-6',
    right: 'M9 18l6-6-6-6',
    arrow: 'M5 12h14M13 6l6 6-6 6',
    chat: 'M21 12a8 8 0 0 1-11.6 7.1L4 20l1-4.6A8 8 0 1 1 21 12z',
    cap: 'M2 9l10-5 10 5-10 5zM6 11v5c0 1.5 3 3 6 3s6-1.5 6-3v-5',
};

/* Teks putih dengan sorotan oranye yang mengikuti kursor */
function SpotlightText({
    text,
    as: Tag = 'p',
    radius = 160,
    className = '',
}: {
    text: string;
    as?: 'h1' | 'p';
    radius?: number;
    className?: string;
}) {
    const ref = useRef<HTMLHeadingElement & HTMLParagraphElement>(null);

    const onMove = (e: React.PointerEvent) => {
        const el = ref.current;
        if (!el) return;
        const r = el.getBoundingClientRect();
        el.style.setProperty('--x', `${e.clientX - r.left}px`);
        el.style.setProperty('--y', `${e.clientY - r.top}px`);
    };

    const onLeave = () => {
        const el = ref.current;
        if (!el) return;
        el.style.setProperty('--x', '-999px');
        el.style.setProperty('--y', '-999px');
    };

    return (
        <Tag
            ref={ref}
            onPointerMove={onMove}
            onPointerLeave={onLeave}
            className={`bg-clip-text text-transparent drop-shadow-[0_2px_8px_rgba(0,0,0,0.45)] ${className}`}
            style={{
                backgroundImage: `radial-gradient(${radius}px circle at var(--x, -999px) var(--y, -999px), #ffb652 0%, #ffd9a0 35%, #ffffff 100%)`,
            }}
        >
            {text}
        </Tag>
    );
}

function Icon({
    name,
    className = 'h-6 w-6',
}: {
    name: string;
    className?: string;
}) {
    return (
        <svg
            viewBox="0 0 24 24"
            className={className}
            fill="none"
            stroke="currentColor"
            strokeWidth={2}
            strokeLinecap="round"
            strokeLinejoin="round"
            aria-hidden="true"
        >
            <path d={ICONS[name]} />
        </svg>
    );
}

function Section({
    id,
    judul,
    sub,
    children,
    className = '',
}: {
    id?: string;
    judul: string;
    sub?: string;
    children: ReactNode;
    className?: string;
}) {
    return (
        <section
            id={id}
            className={`px-6 py-20 md:px-16 md:py-28 ${className}`}
        >
            <div className="mx-auto max-w-full">
                <h2 className="max-w-2xl text-3xl leading-tight font-bold tracking-tight md:text-5xl">
                    {judul}
                </h2>
                {sub && (
                    <p className="mt-4 max-w-2xl text-base text-current/70 md:text-2xl">
                        {sub}
                    </p>
                )}
                <div className="mt-12">{children}</div>
            </div>
        </section>
    );
}

function Faq({ q, a }: { q: string; a: string }) {
    const [open, setOpen] = useState(false);
    return (
        <div className="border-b border-[#e8decd]">
            <button
                onClick={() => setOpen(!open)}
                aria-expanded={open}
                className="flex w-full items-center justify-between gap-6 py-5 text-left text-lg font-semibold focus-visible:outline-2 focus-visible:outline-[#0f7134]"
            >
                {q}
                <motion.span
                    animate={{ rotate: open ? 45 : 0 }}
                    className="grid h-9 w-9 shrink-0 place-items-center rounded-full bg-[#f3f6f5] text-[#0f7134]"
                >
                    <Icon name="plus" className="h-5 w-5" />
                </motion.span>
            </button>
            <AnimatePresence initial={false}>
                {open && (
                    <motion.div
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: 'auto', opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{ duration: 0.3 }}
                        className="overflow-hidden"
                    >
                        <p className="max-w-2xl pb-6 text-neutral-600">{a}</p>
                    </motion.div>
                )}
            </AnimatePresence>
        </div>
    );
}

const containerVariants = {
    hidden: {},
    show: { transition: { staggerChildren: 0.07 } },
};

const rowVariants = {
    hidden: { opacity: 0, x: -28 },
    show: {
        opacity: 1,
        x: 0,
        transition: { duration: 0.45, ease: [0.22, 1, 0.36, 1] as const },
    },
};

function JadwalPendaftaran() {
    const [aktif, setAktif] = useState('Semua');
    const tabs = ['Semua', ...jadwalPendaftaran.map((g) => g.jenjang)];

    const data =
        aktif === 'Semua'
            ? jadwalPendaftaran
            : jadwalPendaftaran.filter((g) => g.jenjang === aktif);

    return (
        <div>
            {/* Tab filter */}
            <div className="mb-6 flex flex-wrap gap-2">
                {tabs.map((t) => (
                    <button
                        key={t}
                        onClick={() => setAktif(t)}
                        className="relative rounded-full px-5 py-2 text-sm font-semibold transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0f7134] md:text-base"
                    >
                        {aktif === t && (
                            <motion.span
                                layoutId="tab-jadwal"
                                className="absolute inset-0 rounded-full bg-[#0f7134]"
                                transition={{
                                    type: 'spring',
                                    stiffness: 400,
                                    damping: 32,
                                }}
                            />
                        )}
                        <span
                            className={`relative z-10 ${
                                aktif === t ? 'text-white' : 'text-[#0f7134]'
                            }`}
                        >
                            {t}
                        </span>
                    </button>
                ))}
            </div>

            {/* Tabel */}
            <motion.div
                initial={{ opacity: 0, y: 40 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.15 }}
                transition={{ duration: 0.6 }}
                className="overflow-x-auto rounded-3xl border border-[#e8decd] bg-white shadow-xl shadow-[#0f7134]/10"
            >
                <table className="w-full min-w-[760px] border-collapse">
                    <thead>
                        <tr className="bg-gradient-to-r from-[#07381a] via-[#0f7134] to-[#1a8a45] text-left text-white">
                            <th className="px-6 py-5 text-center text-base font-bold md:text-lg">
                                Jenjang / Program
                            </th>
                            <th className="px-6 py-5 text-center text-base font-bold md:text-lg">
                                Jalur
                            </th>
                            <th className="px-6 py-5 text-center text-base font-bold md:text-lg">
                                <span className="mr-2 rounded-full bg-[#ffb652] px-3 py-1 text-sm text-[#3b1d00]">
                                    {PERIODE_AKADEMIK}
                                </span>
                                Waktu Pendaftaran
                            </th>
                            <th className="px-6 py-5 text-base font-bold md:text-lg">
                                Status
                            </th>
                        </tr>
                    </thead>

                    {/* key={aktif} membuat animasi stagger diulang tiap ganti tab */}
                    <motion.tbody
                        key={aktif}
                        variants={containerVariants}
                        initial="hidden"
                        animate="show"
                    >
                        {data.map((grup) =>
                            grup.jalur.map((j, i) => {
                                const status = hitungStatus(j.mulai, j.selesai);
                                const s = STATUS_STYLE[status];
                                const progress = hitungProgress(
                                    j.mulai,
                                    j.selesai,
                                );
                                const terakhir = i === grup.jalur.length - 1;

                                return (
                                    <motion.tr
                                        key={`${grup.jenjang}-${j.nama}`}
                                        variants={rowVariants}
                                        whileHover={{
                                            backgroundColor: '#f3f6f5',
                                        }}
                                        className={`group ${
                                            terakhir
                                                ? 'border-b-4 border-[#e8decd]/70 last:border-b-0'
                                                : 'border-b border-[#e8decd]'
                                        }`}
                                    >
                                        {i === 0 && (
                                            <td
                                                rowSpan={grup.jalur.length}
                                                className="border-r border-[#e8decd] bg-gradient-to-b from-white to-[#f3f6f5] px-6 py-4 text-center align-middle"
                                            >
                                                <motion.div
                                                    whileHover={{
                                                        scale: 1.08,
                                                        rotate: -3,
                                                    }}
                                                    transition={{
                                                        type: 'spring',
                                                        stiffness: 300,
                                                    }}
                                                    className="mx-auto flex w-fit flex-col items-center gap-2"
                                                >
                                                    <span className="grid h-14 w-14 place-items-center rounded-2xl bg-[#0f7134] text-white shadow-lg shadow-[#0f7134]/30">
                                                        <Icon
                                                            name={grup.icon}
                                                            className="h-7 w-7"
                                                        />
                                                    </span>
                                                    <span className="text-xl font-bold text-[#0f7134]">
                                                        {grup.jenjang}
                                                    </span>
                                                </motion.div>
                                            </td>
                                        )}

                                        <td className="px-6 py-4">
                                            <span className="justfiy-center inline-flex items-center rounded-lg bg-[#e8decd]/50 px-3 py-1 text-sm font-bold tracking-wide text-neutral-800 transition group-hover:bg-[#ffb652] group-hover:text-[#3b1d00]">
                                                {j.nama}
                                            </span>
                                        </td>

                                        <td className="px-6 py-4">
                                            <p className="font-medium text-neutral-700">
                                                {formatTanggal(j.mulai)}
                                                <span className="mx-2 text-[#c96517]">
                                                    →
                                                </span>
                                                {formatTanggal(j.selesai)}
                                            </p>

                                            {/* Progress bar waktu berjalan */}
                                            <div className="mt-2 h-1.5 w-full max-w-xs overflow-hidden rounded-full bg-[#e8decd]/60">
                                                <motion.div
                                                    initial={{ width: 0 }}
                                                    whileInView={{
                                                        width: `${progress}%`,
                                                    }}
                                                    viewport={{ once: true }}
                                                    transition={{
                                                        duration: 1,
                                                        delay: 0.3,
                                                        ease: 'easeOut',
                                                    }}
                                                    className={`h-full rounded-full ${s.bar}`}
                                                />
                                            </div>
                                        </td>

                                        <td className="px-6 py-4">
                                            <span
                                                className={`inline-flex items-center gap-2 rounded-full px-4 py-1.5 text-sm font-semibold ${s.badge}`}
                                            >
                                                <span className="relative flex h-2.5 w-2.5">
                                                    {status === 'dibuka' && (
                                                        <span
                                                            className={`absolute inline-flex h-full w-full animate-ping rounded-full opacity-60 ${s.dot}`}
                                                        />
                                                    )}
                                                    <span
                                                        className={`relative inline-flex h-2.5 w-2.5 rounded-full ${s.dot}`}
                                                    />
                                                </span>
                                                {s.label}
                                            </span>
                                        </td>
                                    </motion.tr>
                                );
                            }),
                        )}
                    </motion.tbody>
                </table>
            </motion.div>

            <motion.p
                initial={{ opacity: 0 }}
                whileInView={{ opacity: 1 }}
                viewport={{ once: true }}
                transition={{ delay: 0.5 }}
                className="mt-4 text-sm text-neutral-600"
            >
                *Sesuai dengan Ketentuan dan Kuota yang berlaku
            </motion.p>
        </div>
    );
}

/* ------------------------------------------------------------------ */
/*  Halaman                                                            */
/* ------------------------------------------------------------------ */

export default function Beranda({
    fakultas,
    berita,
    jalurPendaftaran,
    tahapRegistrasi,
    programAkademik,
    beasiswa,
}: Props) {
    const [index, setIndex] = useState(0);
    const [filter, setFilter] = useState('Semua');
    const [direction, setDirection] = useState(1);

    const [videoReady, setVideoReady] = useState(false);
    const reduceMotion = useReducedMotion();

    const next = useCallback(
        () => setIndex((i) => (i + 1) % slides.length),
        [],
    );
    const prev = useCallback(
        () => setIndex((i) => (i - 1 + slides.length) % slides.length),
        [],
    );
    const goTo = (i: number) => {
        if (i === index) return;
        setDirection(i > index ? 1 : -1);
        setIndex(i);
    };

    useEffect(() => {
        const t = setTimeout(next, DURASI);
        return () => clearTimeout(t);
    }, [index, next]);

    useEffect(() => {
        const onKey = (e: KeyboardEvent) => {
            if (e.key === 'ArrowRight') next();
            if (e.key === 'ArrowLeft') prev();
        };
        window.addEventListener('keydown', onKey);
        return () => window.removeEventListener('keydown', onKey);
    }, [next, prev]);

    const onDragEnd = (_: unknown, info: PanInfo) => {
        if (info.offset.x < -80) next();
        else if (info.offset.x > 80) prev();
    };

    const slide = slides[index];

    const normalisasi = (item: Tahap | string): Tahap =>
        typeof item === 'string' ? { judul: item, deskripsi: '' } : item;

    const saved = (tahapRegistrasi?.tahap_registrasi ?? []).map(normalisasi);

    return (
        <>
            <Head title="Penerimaan Mahasiswa Baru" />

            <PageBackground>
                {/* ============ HERO / JUMBOTRON ============ */}
                <section className="relative isolate flex min-h-[calc(100dvh-4rem)] w-full items-center overflow-hidden bg-[#07381a] text-white">
                    {/* Gambar cadangan (tampil saat video loading / reduce motion) */}
                    <img
                        src={slides[0]}
                        alt=""
                        aria-hidden="true"
                        className="absolute inset-0 h-full w-full object-cover"
                    />

                    {/* Background video lokal */}
                    {!reduceMotion && (
                        <video
                            src={VIDEO_SRC}
                            poster={slides[0]}
                            autoPlay
                            muted
                            loop
                            playsInline
                            preload="auto"
                            aria-hidden="true"
                            onCanPlay={() => setVideoReady(true)}
                            className={`pointer-events-none absolute inset-0 h-full w-full object-cover transition-opacity duration-1000 ${
                                videoReady ? 'opacity-100' : 'opacity-0'
                            }`}
                        />
                    )}

                    {/* Overlay agar teks tetap terbaca */}
                    <div className="pointer-events-none absolute inset-0 bg-black/45" />

                    {/* Dekorasi */}
                    <div className="pointer-events-none absolute -top-32 -left-32 h-96 w-96 rounded-full bg-[#ffb652]/15 blur-3xl" />
                    <div className="pointer-events-none absolute -right-24 -bottom-24 h-96 w-96 rounded-full bg-[#c96517]/20 blur-3xl" />

                    {/* Konten Hero */}
                    <div className="relative z-10 mx-auto flex w-full flex-col items-center gap-3 px-5 py-12 text-center sm:px-8 md:mt-[-50px] md:gap-2 md:py-16">
                        {/* Judul utama */}
                        <motion.div
                            initial={{ opacity: 0, y: 24 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ duration: 0.7, delay: 0.1 }}
                            className="w-full"
                        >
                            <SpotlightText
                                as="h1"
                                text={JUDUL}
                                radius={170}
                                className="text-4xl leading-none font-extrabold tracking-tight sm:text-5xl md:text-6xl"
                            />
                        </motion.div>

                        {/* Subjudul dan nama kampus */}
                        <motion.div
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ duration: 0.7, delay: 0.2 }}
                            className="flex flex-col items-center"
                        >
                            <SpotlightText
                                as="p"
                                text={SUBJUDUL}
                                radius={110}
                                className="text-sm leading-snug font-medium sm:text-base md:text-3xl"
                            />

                            <SpotlightText
                                as="p"
                                text={NAMA_KAMPUS}
                                radius={130}
                                className="text-base leading-snug font-medium sm:text-lg md:text-3xl"
                            />
                        </motion.div>

                        {/* Banner slider */}
                        <motion.div
                            initial={{ opacity: 0, scale: 0.97 }}
                            animate={{ opacity: 1, scale: 1 }}
                            transition={{ duration: 0.8, delay: 0.3 }}
                            className="w-full max-w-[2100px]"
                        >
                            <div className="relative aspect-[21/9] w-full overflow-hidden md:my-[-60px] transition-opacity duration-300 hover:opacity-30">
                                <AnimatePresence
                                    initial={false}
                                    custom={direction}
                                >
                                    <motion.div
                                        key={index}
                                        custom={direction}
                                        variants={slideVariants}
                                        initial="enter"
                                        animate="center"
                                        exit="exit"
                                        transition={{
                                            duration: 0.7,
                                            ease: [0.77, 0, 0.175, 1],
                                        }}
                                        className="absolute inset-0 cursor-grab active:cursor-grabbing"
                                        drag="x"
                                        dragConstraints={{
                                            left: 0,
                                            right: 0,
                                        }}
                                        dragElastic={0.2}
                                        onDragEnd={onDragEnd}
                                    >
                                        <a
                                            href="https://uca.ecampuz.com/eadmisi/"
                                            target="__blank"
                                        >
                                            <img
                                                src={slide}
                                                alt="Suasana kampus Universitas Cendekia Abditama"
                                                draggable={false}
                                                className="h-full max-h-[900px] w-full object-contain"
                                            />
                                        </a>
                                    </motion.div>
                                </AnimatePresence>
                            </div>
                        </motion.div>

                        {/* Tombol pendaftaran */}
                        <motion.div
                            initial={{ opacity: 0, y: 24 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ duration: 0.7, delay: 0.4 }}
                            className="flex flex-wrap justify-center gap-3 pt-1"
                        >
                            <a
                                href={DAFTAR_URL}
                                target="__blank"
                                className="group inline-flex items-center gap-2 rounded-full bg-[#ffb652] px-7 py-3 text-xl font-bold text-[#3b1d00] shadow-lg shadow-[#ffb652]/30 transition hover:-translate-y-0.5 hover:bg-[#ffc574] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white md:px-8 md:py-3.5"
                            >
                                Daftar sekarang
                                <Icon
                                    name="arrow"
                                    className="h-5 w-5 transition group-hover:translate-x-1"
                                />
                            </a>

                            <Link
                                href={fakultasUrl.public.url()}
                                className="inline-flex items-center rounded-full border border-white/50 bg-white/10 px-7 py-3 text-xl font-semibold backdrop-blur transition hover:-translate-y-0.5 hover:bg-white/25 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white md:px-8 md:py-3.5"
                                viewTransition
                            >
                                Lihat Program Studi
                            </Link>
                        </motion.div>
                    </div>
                </section>

                {/* ============ INFO CEPAT ============ */}
                <div className="relative z-10 mx-auto -mt-1 max-w-6xl px-6 md:px-16">
                    <div className="overflow-hidden rounded-b-3xl bg-white px-8 py-6 shadow-xl shadow-[#0f7134]/10">
                        <p className="text-center text-3xl font-bold text-neutral-500">
                            Jenis Pendaftaran
                        </p>

                        <div className="mt-3 grid gap-3 md:grid-cols-2">
                            {['Jalur Reguler', 'Jalur Beasiswa'].map(
                                (jalur) => (
                                    <p
                                        key={jalur}
                                        className="rounded-xl bg-[#f3f6f5] px-5 py-3 text-center text-2xl font-bold text-[#0f7134]"
                                    >
                                        {jalur}
                                    </p>
                                ),
                            )}
                        </div>
                    </div>
                </div>

                {programAkademik.length > 0 && (
                    <section className="md:px-16 md:py-28">
                        <div className="mx-auto">
                            <div
                                className="grid justify-items-center gap-6"
                                style={{
                                    gridTemplateColumns: `repeat(${Math.min(programAkademik.length, 4)}, minmax(0, 1fr))`,
                                }}
                            >
                                {programAkademik.map((item, index) => (
                                    <motion.div
                                        key={item.id}
                                        initial={{ opacity: 0, y: 40 }}
                                        whileInView={{ opacity: 1, y: 0 }}
                                        viewport={{
                                            once: true,
                                            amount: 0.3,
                                        }}
                                        transition={{
                                            duration: 0.6,
                                            delay: index * 0.15,
                                        }}
                                        className="group relative w-full max-w-[700px] overflow-hidden rounded-xl"
                                    >
                                        <a href={fakultasUrl.public.url()}>
                                            <img
                                                src={`/storage/${item.gambar}`}
                                                alt="jalur pendaftaran"
                                                className="block w-full transition-transform duration-500 ease-out group-hover:scale-110"
                                            />
                                        </a>
                                        <div className="pointer-events-none" />

                                        {/* Overlay gelap */}
                                        {item.status === 'Nonaktif' && (
                                            <div className="absolute inset-0 bg-black/30" />
                                        )}
                                    </motion.div>
                                ))}
                            </div>
                        </div>
                    </section>
                )}

                <h1 className="text-center text-4xl font-bold text-[#20673d] text-shadow-lg/10">
                    Jalur Pendaftaran Program Sarjana
                </h1>

                {jalurPendaftaran.length > 0 && (
                    <section className="md:px-16 md:py-28">
                        <div className="mx-auto">
                            <div
                                className="grid justify-items-center gap-6"
                                style={{
                                    gridTemplateColumns: `repeat(${Math.min(jalurPendaftaran.length, 4)}, minmax(0, 1fr))`,
                                }}
                            >
                                {jalurPendaftaran.map((item, index) => (
                                    <motion.div
                                        key={item.id}
                                        initial={{ opacity: 0, y: 40 }}
                                        whileInView={{ opacity: 1, y: 0 }}
                                        viewport={{
                                            once: true,
                                            amount: 0.3,
                                        }}
                                        transition={{
                                            duration: 0.6,
                                            delay: index * 0.15,
                                        }}
                                        className="group relative w-full max-w-[500px] overflow-hidden rounded-xl"
                                    >
                                        <img
                                            src={`/storage/${item.gambar}`}
                                            alt="jalur pendaftaran"
                                            className="block w-full transition-transform duration-500 ease-out group-hover:scale-110"
                                        />
                                        <div className="pointer-events-none" />

                                        {/* Overlay gelap */}
                                        {item.status === 'Nonaktif' && (
                                            <div className="absolute inset-0 bg-black/30" />
                                        )}
                                    </motion.div>
                                ))}
                            </div>
                        </div>
                    </section>
                )}

                {/* ============ FAKULTAS ============ */}
                <Section
                    id="fakultas"
                    judul="Kenali fakultas kami"
                    sub="Temukan fakultas yang sesuai dengan minat dan bidang keilmuan yang ingin kamu tekuni."
                    className="bg-[#f3f6f5]"
                >
                    {fakultas.length > 0 ? (
                        <motion.div layout className="flex gap-6">
                            {fakultas.map((item) => (
                                <motion.div
                                    layout
                                    key={item.id}
                                    initial={{ opacity: 0, y: 40 }}
                                    whileInView={{ opacity: 1, y: 0 }}
                                    viewport={{
                                        once: true,
                                        amount: 0.3,
                                    }}
                                    transition={{
                                        duration: 0.6,
                                        delay: index * 0.15,
                                    }}
                                    className="group flex flex-col overflow-hidden rounded-2xl bg-white shadow-sm transition-all duration-300 hover:-translate-y-1 hover:shadow-lg hover:shadow-[#0f7134]/10"
                                >
                                    {/* Gambar Fakultas */}
                                    <div className="aspect-[16/10] w-full overflow-hidden bg-[#e8efea]">
                                        <img
                                            src={`/storage/${item.gambar}`}
                                            alt={item.nm_fakultas}
                                            className="h-full w-full object-contain transition-transform duration-500 group-hover:scale-105"
                                            loading="lazy"
                                        />
                                    </div>

                                    {/* Informasi Fakultas */}
                                    <div className="flex flex-1 flex-col p-6">
                                        <h3 className="text-3xl font-bold text-neutral-800">
                                            Fakultas {item.nm_fakultas}
                                        </h3>

                                        <div className="mt-auto pt-5">
                                            <Link
                                                className="inline-flex items-center gap-2 text-xl font-semibold text-[#0f7134] transition group-hover:text-[#c96517]"
                                                href={fakultasUrl.public.url()}
                                                viewTransition
                                            >
                                                Kenali fakultas
                                                <Icon
                                                    name="arrow"
                                                    className="h-6 w-6 transition-transform group-hover:translate-x-1"
                                                />
                                            </Link>
                                        </div>
                                    </div>
                                </motion.div>
                            ))}
                        </motion.div>
                    ) : (
                        <div className="flex flex-col items-center justify-center rounded-3xl border border-dashed border-[#e8decd] bg-white px-6 py-16 text-center">
                            <div className="flex h-20 w-20 items-center justify-center rounded-full bg-[#0f7134]/10 text-[#0f7134]">
                                <BookOpen
                                    className="h-12 w-12"
                                    strokeWidth={1.8}
                                />
                            </div>

                            <h3 className="mt-5 text-2xl font-bold text-neutral-800">
                                Belum ada Fakultas
                            </h3>

                            <p className="mt-2 max-w-md text-2xl text-neutral-600">
                                Informasi fakultas akan segera ditampilkan di
                                sini. Silakan kembali lagi nanti.
                            </p>
                        </div>
                    )}
                </Section>

                {/* ============ BERITA ============ */}
                <Section
                    id="berita"
                    judul="Berita dan informasi terbaru"
                    sub="Pengumuman, jadwal, dan kegiatan terbaru seputar penerimaan mahasiswa baru."
                >
                    {berita.length === 0 ? (
                        <div className="flex flex-col items-center justify-center rounded-3xl border border-dashed border-[#e8decd] bg-white px-6 py-16 text-center">
                            <div className="flex h-16 w-16 items-center justify-center rounded-full bg-[#0f7134]/10 text-[#0f7134]">
                                <svg
                                    xmlns="http://www.w3.org/2000/svg"
                                    viewBox="0 0 24 24"
                                    fill="none"
                                    stroke="currentColor"
                                    strokeWidth={1.8}
                                    strokeLinecap="round"
                                    strokeLinejoin="round"
                                    className="h-8 w-8"
                                >
                                    <path d="M4 5a2 2 0 0 1 2-2h11a2 2 0 0 1 2 2v14a2 2 0 0 0 2 2H6a2 2 0 0 1-2-2V5Z" />
                                    <path d="M19 8h2v11a2 2 0 0 1-2 2" />
                                    <path d="M8 8h7M8 12h7M8 16h4" />
                                </svg>
                            </div>
                            <h3 className="mt-5 text-xl font-bold text-neutral-800">
                                Belum ada berita
                            </h3>
                            <p className="mt-2 max-w-md text-neutral-600">
                                Pengumuman dan informasi terbaru seputar
                                penerimaan mahasiswa baru akan tampil di sini.
                                Silakan kembali lagi nanti.
                            </p>
                        </div>
                    ) : (
                        <>
                            <div className="grid gap-6 lg:grid-cols-5">
                                {/* Berita utama */}
                                <a
                                    href={`/berita/${berita[0].slug}`}
                                    className="group relative flex min-h-[420px] flex-col justify-end overflow-hidden rounded-3xl bg-[#0f7134] text-white lg:col-span-3 lg:row-span-2"
                                >
                                    <img
                                        src={berita[0].gambar}
                                        alt={berita[0].judul}
                                        className="absolute inset-0 h-full w-full object-cover transition duration-500 group-hover:scale-105"
                                    />
                                    <div className="absolute inset-0 bg-gradient-to-t from-[#07381a]/95 via-black/30 to-transparent" />
                                    <div className="relative p-8 md:p-10">
                                        <div className="flex items-center gap-3 text-sm">
                                            <span className="rounded-full bg-[#ffb652] px-3 py-1 font-semibold text-[#3b1d00]">
                                                {
                                                    berita[0].kategori
                                                        ?.nm_kategori
                                                }
                                            </span>
                                            <span className="text-white/80">
                                                {berita[0].published_at}
                                            </span>
                                        </div>
                                        <h3 className="mt-4 text-2xl leading-tight font-bold md:text-4xl">
                                            {berita[0].judul}
                                        </h3>
                                        <p className="mt-3 line-clamp-2 max-w-xl text-white/85">
                                            {berita[0].ringkasan_berita}
                                        </p>
                                        <span className="mt-5 inline-flex items-center gap-2 font-semibold text-[#ffb652]">
                                            Baca selengkapnya
                                            <Icon
                                                name="arrow"
                                                className="h-5 w-5 transition group-hover:translate-x-1"
                                            />
                                        </span>
                                    </div>
                                </a>

                                {/* Berita lainnya */}
                                {berita.slice(1).map((b) => (
                                    <a
                                        key={b.slug}
                                        href={`/berita/${b.slug}`}
                                        className="group flex overflow-hidden rounded-3xl border border-[#e8decd] bg-white transition hover:shadow-lg hover:shadow-[#0f7134]/10 lg:col-span-2"
                                    >
                                        <div className="w-2/5 shrink-0 overflow-hidden">
                                            <img
                                                src={b.gambar}
                                                alt={b.judul}
                                                className="h-full w-full object-cover transition duration-500 group-hover:scale-105"
                                            />
                                        </div>
                                        <div className="flex flex-1 flex-col p-6">
                                            <div className="flex flex-wrap items-center gap-2 text-xs">
                                                <span className="rounded-full bg-[#0f7134]/10 px-3 py-1 font-semibold text-[#0f7134]">
                                                    {b.kategori?.nm_kategori}
                                                </span>
                                                <span className="text-neutral-500">
                                                    {b.published_at}
                                                </span>
                                            </div>
                                            <h3 className="mt-3 line-clamp-2 text-lg leading-snug font-bold">
                                                {b.judul}
                                            </h3>
                                            <p className="mt-2 line-clamp-2 text-sm text-neutral-600">
                                                {b.ringkasan_berita}
                                            </p>
                                            <span className="mt-auto inline-flex items-center gap-1.5 pt-4 text-sm font-semibold text-[#c96517]">
                                                Baca selengkapnya
                                                <Icon
                                                    name="arrow"
                                                    className="h-4 w-4 transition group-hover:translate-x-1"
                                                />
                                            </span>
                                        </div>
                                    </a>
                                ))}
                            </div>

                            {/* <div className="mt-10 text-center">
                                <a
                                    href={index}
                                    className="inline-flex items-center gap-2 rounded-full border border-[#0f7134] px-7 py-3 font-semibold text-[#0f7134] transition hover:bg-[#0f7134] hover:text-white"
                                >
                                    Lihat semua berita
                                    <Icon name="arrow" className="h-5 w-5" />
                                </a>
                            </div> */}
                        </>
                    )}
                </Section>

                {/* ============ ALUR ============ */}
                <Section
                    id="alur"
                    judul="Langkah menjadi mahasiswa baru"
                    sub="Seluruh proses dilakukan online lewat portal pendaftaran."
                    className="bg-[#e8decd]/45"
                >
                    {saved.length > 0 ? (
                        <ol className="grid gap-x-10 gap-y-8 md:grid-cols-2 lg:grid-cols-3">
                            {saved.map((a, i) => (
                                <li key={i} className="flex gap-5">
                                    <span className="grid h-12 w-12 shrink-0 place-items-center rounded-full bg-[#c96517] text-lg font-bold text-white">
                                        {i + 1}
                                    </span>
                                    <div>
                                        <h3 className="text-lg font-bold">
                                            {a.judul}
                                        </h3>
                                        <p className="mt-1 text-neutral-700">
                                            {a.deskripsi}
                                        </p>
                                    </div>
                                </li>
                            ))}
                        </ol>
                    ) : (
                        <div className="flex flex-col items-center justify-center rounded-3xl border border-dashed border-[#e8decd] bg-white px-6 py-16 text-center">
                            <div className="flex h-16 w-16 items-center justify-center rounded-full bg-[#0f7134]/10 text-[#0f7134]">
                                <ClipboardList
                                    className="h-8 w-8"
                                    strokeWidth={1.8}
                                />
                            </div>
                            <h3 className="mt-5 text-xl font-bold text-neutral-800">
                                Belum ada langkah registrasi
                            </h3>
                            <p className="mt-2 max-w-md text-neutral-600">
                                Langkah registrasi akan tampil di sini. Silakan
                                kembali lagi nanti.
                            </p>
                        </div>
                    )}
                </Section>

                {/* ============ JADWAL ============ */}
                <Section
                    id="jadwal"
                    judul="Masa / Waktu Pendaftaran Mahasiswa Baru"
                    sub="Program Sarjana, Profesi dan Magister. Daftar lebih awal supaya persiapanmu lebih tenang."
                >
                    <JadwalPendaftaran />
                </Section>

                {/* ============ BIAYA & BEASISWA ============ */}
                <Section
                    id="beasiswa"
                    judul="Biaya kuliah dan beasiswa"
                    className="bg-[#f3f6f5]"
                >
                    <div className="grid gap-6 lg:grid-cols-2">
                        <div className="rounded-3xl bg-white p-8 md:p-10">
                            <h3 className="text-2xl font-bold">
                                Rincian biaya
                            </h3>
                            <p className="mt-3 text-neutral-600">
                                Biaya berbeda untuk tiap program studi dan jalur
                                masuk. Minta rincian lengkapnya ke panitia agar
                                tidak ada biaya yang tidak terduga.
                            </p>
                            <a
                                href={WA_LINK}
                                target="_blank"
                                rel="noreferrer"
                                className="mt-6 inline-flex items-center gap-2 rounded-full bg-[#0f7134] px-6 py-3 font-semibold text-white transition hover:bg-[#0c5c2a]"
                            >
                                <Icon name="chat" className="h-5 w-5" />
                                Tanya biaya via WhatsApp
                            </a>
                        </div>
                        <div className="rounded-3xl bg-[#0f7134] p-8 text-white md:p-10">
                            <h3 className="text-2xl font-bold">Beasiswa</h3>
                            <ul className="mt-6 space-y-4">
                                {beasiswa.map((b) => (
                                    <li
                                        key={b.id}
                                        className="flex items-start gap-3"
                                    >
                                        <span className="mt-0.5 grid h-6 w-6 shrink-0 place-items-center rounded-full bg-[#ffb652] text-[#3b1d00]">
                                            <Icon
                                                name="check"
                                                className="h-3.5 w-3.5"
                                            />
                                        </span>
                                        {b.nm_beasiswa}
                                    </li>
                                ))}
                            </ul>
                        </div>
                    </div>
                </Section>

                {/* ============ FAQ ============ */}
                <Section id="faq" judul="Pertanyaan yang sering diajukan">
                    <div className="mx-auto max-w-[1500px] border-t border-[#e8decd]">
                        {faq.map((f) => (
                            <Faq key={f.q} {...f} />
                        ))}
                    </div>
                </Section>

                {/* ============ CTA AKHIR ============ */}
                <section className="px-6 pb-20 md:px-16 md:pb-28">
                    <div className="relative mx-auto max-w-6xl overflow-hidden rounded-[2rem] bg-[#0f7134] px-8 py-16 text-white md:px-16 md:py-20">
                        <div className="pointer-events-none absolute -top-24 -right-24 h-72 w-72 rounded-full bg-[#ffb652]/25" />
                        <div className="pointer-events-none absolute right-40 -bottom-32 h-64 w-64 rounded-full bg-[#c96517]/30" />
                        <div className="relative max-w-2xl">
                            <h2 className="text-3xl leading-tight font-bold md:text-5xl">
                                Siap menjadi bagian dari kampus kami?
                            </h2>
                            <p className="mt-4 text-lg text-white/85">
                                Buat akun, isi formulir, dan selesaikan
                                pendaftaranmu hari ini.
                            </p>
                            <div className="mt-8 flex flex-wrap gap-3">
                                <a
                                    href={DAFTAR_URL}
                                    className="rounded-full bg-[#ffb652] px-7 py-3.5 font-semibold text-[#3b1d00] transition hover:bg-[#ffc574]"
                                >
                                    Daftar sekarang
                                </a>
                                <a
                                    href={WA_LINK}
                                    target="_blank"
                                    rel="noreferrer"
                                    className="rounded-full border border-white/50 px-7 py-3.5 font-semibold transition hover:bg-white/15"
                                >
                                    Hubungi panitia
                                </a>
                            </div>
                        </div>
                    </div>
                </section>

                {/* Tombol WhatsApp melayang */}
                <a
                    href={WA_LINK}
                    target="_blank"
                    rel="noreferrer"
                    aria-label="Chat panitia PMB lewat WhatsApp"
                    className="fixed right-5 bottom-5 z-50 grid h-14 w-14 place-items-center rounded-full bg-[#c96517] text-white shadow-lg shadow-black/25 transition hover:scale-110 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#c96517]"
                >
                    <Icon name="chat" className="h-7 w-7" />
                </a>
            </PageBackground>
        </>
    );
}
