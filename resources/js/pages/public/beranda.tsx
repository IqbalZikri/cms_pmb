import { JalurPendaftaran } from '@/types/jalur-pendaftaran';
import { Prodi } from '@/types/prodi';
import { Tahap, TahapRegistrasi } from '@/types/tahap-registrasi';
import { Head, Link, usePage } from '@inertiajs/react';
import {
    AnimatePresence,
    motion,
    useReducedMotion,
    type PanInfo,
} from 'motion/react';
import {
    ArrowDown,
    ArrowRight,
    BookOpen,
    ClipboardList,
    Flag,
    ImageOff,
    Play,
} from 'lucide-react';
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
import { SharedData } from '../interface/siteData';
import JadwalPendaftaran from '@/components/jadwal-pendaftaran';
import { WaktuPendaftaran } from '@/types/waktu-pendaftaran';
import { ProgramBeasiswa } from '@/types/program-beasiswa';
import JalurPendaftaranController from '@/actions/App/Http/Controllers/JalurPendaftaranController';
import PopupPromo from '@/components/popup-promo';

interface Props {
    fakultas: Fakultas[];
    jalurPendaftaran: JalurPendaftaran[];
    tahapRegistrasi: TahapRegistrasi;
    programAkademik: ProgramAkademik[];
    beasiswa: ProgramBeasiswa[];
    waktuPendaftaran: WaktuPendaftaran[];
}

// const slides = ['/hero/hero1.jpeg', '/hero/hero2.jpeg', '/hero/hero3.jpeg'];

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

/*
 * Jumlah kolom grid gambar yang menyesuaikan layar:
 *  - HP     : 1 kolom
 *  - Tablet : maksimal 2 kolom
 *  - Laptop : maksimal 4 kolom (sama seperti kode asli)
 * Nama class ditulis lengkap supaya terdeteksi Tailwind.
 */
const GRID_MD: Record<number, string> = {
    1: 'md:grid-cols-1',
    2: 'md:grid-cols-2',
};

const GRID_LG: Record<number, string> = {
    1: 'lg:grid-cols-1',
    2: 'lg:grid-cols-2',
    3: 'lg:grid-cols-3',
    4: 'lg:grid-cols-4',
};

const kelasGrid = (jumlah: number) =>
    `grid-cols-1 ${GRID_MD[Math.max(1, Math.min(jumlah, 2))]} ${GRID_LG[Math.max(1, Math.min(jumlah, 4))]}`;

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

function TeksDenganLink({ teks }: { teks: string }) {
    const bagian = teks.split(/(https?:\/\/[^\s,]*[^\s,.])/g);

    return (
        <>
            {bagian.map((item, i) =>
                i % 2 === 1 ? (
                    <a
                        key={i}
                        href={item}
                        target="_blank"
                        rel="noreferrer"
                        className="font-semibold break-all text-[#0f7134] underline underline-offset-2 hover:text-[#c96517]"
                    >
                        {item.replace(/^https?:\/\//, '')}
                    </a>
                ) : (
                    <span key={i}>{item}</span>
                ),
            )}
        </>
    );
}

function AlurRegistrasi({ tahap }: { tahap: Tahap[] }) {
    const reduceMotion = useReducedMotion();

    return (
        <div className="relative mx-auto max-w-5xl">
            {/* Garis utama yang menghubungkan semua langkah */}
            <div
                aria-hidden
                className="absolute top-8 bottom-8 left-5 w-0.5 -translate-x-1/2 bg-gradient-to-b from-[#0f7134]/60 via-[#c96517]/60 to-[#0f7134]/60 lg:left-1/2"
            />

            {/* MULAI */}
            <div className="relative flex lg:justify-center">
                <span className="inline-flex items-center gap-2 rounded-full bg-[#0f7134] px-5 py-3 text-sm font-bold tracking-wide text-white uppercase shadow-lg ring-4 ring-[#0f7134]/20">
                    <Play className="h-4 w-4 fill-current" />
                    Mulai
                    <span className="rounded-full bg-white/20 px-2.5 py-0.5 text-xs font-semibold tracking-normal normal-case">
                        {tahap.length} langkah
                    </span>
                </span>
            </div>

            {/* LANGKAH-LANGKAH */}
            <ol className="relative mt-10 space-y-10 lg:space-y-14">
                {tahap.map((a, i) => {
                    const kiri = i % 2 === 0;

                    return (
                        <motion.li
                            key={i}
                            initial={
                                reduceMotion ? false : { opacity: 0, y: 28 }
                            }
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true, amount: 0.3 }}
                            transition={{ duration: 0.5 }}
                            className="relative pl-14 lg:grid lg:grid-cols-2 lg:gap-x-20 lg:pl-0"
                        >
                            {/* Penanda nomor di garis */}
                            <span className="absolute top-5 left-5 z-10 grid h-10 w-10 -translate-x-1/2 place-items-center rounded-full bg-[#c96517] text-base font-bold text-white shadow-lg ring-4 ring-[#f5f0e8] lg:left-1/2">
                                {i + 1}
                            </span>

                            {/* Kartu */}
                            <div
                                className={`group relative rounded-2xl border border-[#e8decd] bg-white p-5 shadow-sm transition hover:-translate-y-1 hover:border-[#c96517]/60 hover:shadow-lg sm:p-6 ${
                                    kiri ? 'lg:col-start-1' : 'lg:col-start-2'
                                }`}
                            >
                                {/* Penyambung kartu ke garis (desktop) */}
                                <span
                                    aria-hidden
                                    className={`absolute top-10 hidden h-0.5 w-10 bg-[#c96517]/40 lg:block ${
                                        kiri ? '-right-10' : '-left-10'
                                    }`}
                                />
                                {/* Penyambung kartu ke garis (mobile) */}
                                <span
                                    aria-hidden
                                    className="absolute top-10 -left-4 h-0.5 w-4 bg-[#c96517]/40 lg:hidden"
                                />

                                {/* Angka besar sebagai latar */}
                                <div
                                    aria-hidden
                                    className="pointer-events-none absolute inset-0 overflow-hidden rounded-2xl"
                                >
                                    <span className="absolute -top-2 right-4 text-7xl font-black text-[#0f7134]/[0.07] select-none">
                                        {String(i + 1).padStart(2, '0')}
                                    </span>
                                </div>

                                <div className="relative">
                                    <span className="text-xs font-bold tracking-widest text-[#0f7134] uppercase">
                                        Langkah {i + 1} dari {tahap.length}
                                    </span>

                                    <h3 className="mt-2 text-lg font-bold text-neutral-900 sm:text-xl">
                                        {a.judul}
                                    </h3>

                                    <p className="mt-2 leading-7 text-neutral-700">
                                        <TeksDenganLink teks={a.deskripsi} />
                                    </p>
                                </div>
                            </div>
                        </motion.li>
                    );
                })}
            </ol>

            {/* SELESAI */}
            <div className="relative mt-10 flex lg:justify-center">
                <span className="inline-flex items-center gap-2 rounded-full bg-[#0f7134] px-5 py-3 text-sm font-bold tracking-wide text-white uppercase shadow-lg ring-4 ring-[#0f7134]/20">
                    <Flag className="h-4 w-4" />
                    Mahasiswa Baru
                </span>
            </div>
        </div>
    );
}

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

export function Icon({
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
            className={`px-5 py-14 sm:px-6 sm:py-20 md:px-16 md:py-28 ${className}`}
        >
            <div className="mx-auto max-w-full">
                <h2 className="max-w-2xl text-2xl leading-tight font-bold tracking-tight sm:text-3xl md:text-4xl lg:text-5xl">
                    {judul}
                </h2>
                {sub && (
                    <p className="mt-4 max-w-2xl text-base text-current/70 md:text-xl lg:text-2xl">
                        {sub}
                    </p>
                )}
                <div className="mt-8 sm:mt-12">{children}</div>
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
                className="flex w-full items-center justify-between gap-4 py-4 text-left text-base font-semibold focus-visible:outline-2 focus-visible:outline-[#0f7134] sm:py-5 sm:text-lg lg:gap-6 lg:text-xl"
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
                        <p className="max-w-2xl pb-5 text-base text-neutral-600 sm:pb-6 sm:text-lg lg:text-xl">
                            {a}
                        </p>
                    </motion.div>
                )}
            </AnimatePresence>
        </div>
    );
}

/* ------------------------------------------------------------------ */
/*  Halaman                                                            */
/* ------------------------------------------------------------------ */

export default function Beranda({
    fakultas,
    jalurPendaftaran,
    tahapRegistrasi,
    programAkademik,
    beasiswa,
    waktuPendaftaran,
}: Props) {
    const { site } = usePage<SharedData>().props;
    const JUDUL = 'PMB UCA';
    const SUBJUDUL = 'Sistem Informasi Penerimaan Mahasiswa Baru';
    const WA_LINK = `https://wa.me/${site.whatsapp}?text=${encodeURIComponent('Halo, saya ingin bertanya tentang PMB.')}`;
    const VIDEO_SRC = '/Profil_UCA_2025.mp4';
    const jalurDitampilkan = jalurPendaftaran.filter(
        (item) => item.nm_jalur_pendaftaran !== 'RPL-PK (Perolehan Kredit)',
    );

    console.log(site);

    const [index, setIndex] = useState(0);
    const [direction, setDirection] = useState(1);

    const [videoReady, setVideoReady] = useState(false);
    const reduceMotion = useReducedMotion();
    const slides = [
        `${site.gambar_banner_1}`,
        `${site.gambar_banner_2}`,
        `${site.gambar_banner_3}`,
    ];

    const next = useCallback(
        () => setIndex((i) => (i + 1) % slides.length),
        [],
    );
    const prev = useCallback(
        () => setIndex((i) => (i - 1 + slides.length) % slides.length),
        [],
    );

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
                <PopupPromo
                    aktif={site.popup_aktif}
                    gambar={site.popup_gambar}
                    judul={site.popup_judul}
                    link={site.popup_link}
                />
                {/* ============ HERO / JUMBOTRON ============ */}
                <section className="relative isolate flex min-h-[calc(100dvh-4rem)] w-full items-center overflow-hidden bg-[#07381a] text-white">
                    {/* Gambar cadangan (tampil saat video loading / reduce motion) */}
                    <img
                        src={site.gambar_banner_1}
                        alt=""
                        aria-hidden="true"
                        className="absolute inset-0 h-full w-full object-cover"
                    />

                    {/* Background video lokal */}
                    {!reduceMotion && (
                        <video
                            src={VIDEO_SRC}
                            poster={VIDEO_SRC}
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
                    <div className="relative z-10 mx-auto flex w-full flex-col items-center gap-3 px-4 py-12 text-center sm:px-8 md:gap-3 md:py-16 lg:mt-[-50px] lg:gap-2">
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
                                className="text-sm leading-snug font-medium sm:text-base md:text-2xl lg:text-3xl"
                            />

                            <SpotlightText
                                as="p"
                                text={'Universitas Cendekia Abditama'}
                                radius={130}
                                className="text-base leading-snug font-medium sm:text-lg md:text-2xl lg:text-3xl"
                            />
                        </motion.div>

                        {/* Banner slider */}
                        <motion.div
                            initial={{ opacity: 0, scale: 0.97 }}
                            animate={{ opacity: 1, scale: 1 }}
                            transition={{ duration: 0.8, delay: 0.3 }}
                            className="w-full max-w-[2100px]"
                        >
                            <div className="relative aspect-[21/9] w-full overflow-hidden transition-opacity duration-300 hover:opacity-30 lg:my-[-60px]">
                                <AnimatePresence
                                    initial={false}
                                    custom={direction}
                                >
                                    {slide.length >= 1 ? (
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
                                            href={site.daftar_url ?? '#'}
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
                                    ) : ('')}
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
                                href={site.daftar_url ?? '#'}
                                target="__blank"
                                className="group inline-flex items-center gap-2 rounded-full bg-[#ffb652] px-6 py-3 text-base font-bold text-[#3b1d00] shadow-lg shadow-[#ffb652]/30 transition hover:-translate-y-0.5 hover:bg-[#ffc574] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white sm:px-7 sm:text-lg md:px-8 md:py-3.5 md:text-xl"
                            >
                                Daftar sekarang
                                <Icon
                                    name="arrow"
                                    className="h-5 w-5 transition group-hover:translate-x-1"
                                />
                            </a>

                            <Link
                                href="#fakultas"
                                className="inline-flex items-center rounded-full border border-white/50 bg-white/10 px-6 py-3 text-base font-semibold backdrop-blur transition hover:-translate-y-0.5 hover:bg-white/25 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white sm:px-7 sm:text-lg md:px-8 md:py-3.5 md:text-xl"
                                viewTransition
                            >
                                Lihat Fakultas
                            </Link>
                        </motion.div>
                    </div>
                </section>

                {/* ============ INFO CEPAT ============ */}
                <div className="relative z-10 mx-auto -mt-1 max-w-6xl px-4 sm:px-6 md:px-16">
                    <div className="overflow-hidden rounded-b-3xl bg-white px-5 py-5 shadow-xl shadow-[#0f7134]/10 sm:px-8 sm:py-6">
                        <p className="text-center text-xl font-bold text-neutral-500 sm:text-2xl md:text-3xl">
                            Jenis Pendaftaran
                        </p>

                        <div className="mt-3 grid gap-3 md:grid-cols-2">
                            {['Jalur Reguler', 'Jalur Beasiswa'].map(
                                (jalur) => (
                                    <a
                                        href={
                                            JalurPendaftaranController.public()
                                                .url
                                        }
                                        key={jalur}
                                        className="rounded-xl bg-[#f3f6f5] px-5 py-3 text-center text-xl font-bold text-[#0f7134] md:text-2xl"
                                    >
                                        {jalur}
                                    </a>
                                ),
                            )}
                        </div>
                    </div>
                </div>

                {programAkademik.length > 0 && (
                    <section className="px-4 py-10 sm:px-6 md:px-16 md:py-28">
                        <div className="mx-auto">
                            <div
                                className={`grid justify-items-center gap-4 sm:gap-6 ${kelasGrid(programAkademik.length)}`}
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

                {jalurPendaftaran.length > 0 && (
                    <>
                        <h1 className="px-4 pt-6 text-center text-3xl font-bold text-[#20673d] text-shadow-lg/10 sm:text-4xl md:pt-0 md:text-5xl lg:text-6xl">
                            Jalur Pendaftaran Program Sarjana
                        </h1>

                        <section className="px-4 py-10 sm:px-6 md:px-10 lg:px-16 lg:py-20">
                            <div className="">
                                <div className="mx-auto flex flex-wrap items-center justify-center justify-items-center gap-6 lg:gap-8">
                                    {jalurDitampilkan.map((item, index) => (
                                        <motion.div
                                            key={item.id}
                                            initial={{ opacity: 0, y: 40 }}
                                            whileInView={{
                                                opacity: 1,
                                                y: 0,
                                            }}
                                            viewport={{
                                                once: true,
                                                amount: 0.2,
                                            }}
                                            transition={{
                                                duration: 0.5,
                                                delay: index * 0.1,
                                            }}
                                            className="group relative w-full max-w-[420px] overflow-hidden rounded-2xl bg-white shadow-md transition-shadow duration-300 hover:shadow-xl"
                                        >
                                            <div className="relative aspect-[16/10] w-full overflow-hidden bg-gradient-to-br from-[#e8f0e9] to-[#d1e2d4]">
                                                {item.gambar ? (
                                                    <img
                                                        src={`/storage/${item.gambar}`}
                                                        alt={
                                                            item.nm_jalur_pendaftaran
                                                        }
                                                        className="h-full w-full object-contain transition-transform duration-500 group-hover:scale-105"
                                                    />
                                                ) : (
                                                    <div className="flex h-full flex-col items-center justify-center gap-3 p-6 text-center">
                                                        <ImageOff className="size-12 text-[#20673d]/50" />
                                                        <p className="font-semibold text-[#20673d]">
                                                            {item.nm_jalur_pendaftaran.includes(
                                                                'RPL',
                                                            )
                                                                ? 'Jalur Rekognisi Pembelajaran Lampau (RPL)'
                                                                : item.nm_jalur_pendaftaran}
                                                        </p>
                                                        <p className="text-sm text-gray-500">
                                                            Gambar belum
                                                            tersedia
                                                        </p>
                                                    </div>
                                                )}

                                                {item.status === 'Nonaktif' && (
                                                    <div className="absolute inset-0 bg-black/40" />
                                                )}
                                            </div>
                                        </motion.div>
                                    ))}
                                </div>
                            </div>
                        </section>
                    </>
                )}

                {/* ============ FAKULTAS ============ */}
                <Section
                    id="fakultas"
                    judul="Kenali fakultas kami"
                    sub="Temukan fakultas yang sesuai dengan minat dan bidang keilmuan yang ingin kamu tekuni."
                    className="bg-[#f3f6f5]"
                >
                    {fakultas.length > 0 ? (
                        <motion.div
                            layout
                            className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:flex"
                        >
                            {fakultas.map((item, i) => (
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
                                        delay: i * 0.15,
                                    }}
                                    className="group flex flex-col overflow-hidden rounded-2xl bg-white shadow-sm transition-all duration-300 hover:-translate-y-1 hover:shadow-lg hover:shadow-[#0f7134]/10"
                                >
                                    {/* Gambar Fakultas */}
                                    <div className="aspect-[16/10] w-full overflow-hidden bg-[#e8efea]">
                                        {item.gambar ? (
                                            <img
                                                src={`/storage/${item.gambar}`}
                                                alt={item.nm_fakultas}
                                                className="h-full w-full object-contain transition-transform duration-500 group-hover:scale-105"
                                                loading="lazy"
                                            />
                                        ) : (
                                            <div className="flex h-full w-full flex-col items-center justify-center gap-2 text-[#6b0f1a]/50">
                                                <ImageOff
                                                    size={40}
                                                    strokeWidth={1.5}
                                                />
                                                <span className="text-sm font-medium">
                                                    Gambar belum tersedia
                                                </span>
                                            </div>
                                        )}
                                    </div>

                                    {/* Informasi Fakultas */}
                                    <div className="flex flex-1 flex-col p-5 sm:p-6">
                                        <h3 className="text-2xl font-bold text-neutral-800 md:text-3xl">
                                            Fakultas {item.nm_fakultas}
                                        </h3>

                                        <div className="mt-auto pt-5">
                                            <Link
                                                className="inline-flex items-center gap-2 text-lg font-semibold text-[#0f7134] transition group-hover:text-[#c96517] md:text-xl"
                                                href={item.link_web}
                                                target="__blank"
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
                        <div className="flex flex-col items-center justify-center rounded-3xl border border-dashed border-[#e8decd] bg-white px-5 py-12 text-center sm:px-6 sm:py-16">
                            <div className="flex h-16 w-16 items-center justify-center rounded-full bg-[#0f7134]/10 text-[#0f7134] sm:h-20 sm:w-20">
                                <BookOpen
                                    className="h-9 w-9 sm:h-12 sm:w-12"
                                    strokeWidth={1.8}
                                />
                            </div>

                            <h3 className="mt-5 text-xl font-bold text-neutral-800 sm:text-2xl">
                                Belum ada Fakultas
                            </h3>

                            <p className="mt-2 max-w-md text-base text-neutral-600 sm:text-xl lg:text-2xl">
                                Informasi fakultas akan segera ditampilkan di
                                sini. Silakan kembali lagi nanti.
                            </p>
                        </div>
                    )}
                </Section>

                {/* ============ BERITA ============ */}
                {/* Blok Berita yang sebelumnya dikomentari dihilangkan di versi ini. */}

                {/* ============ ALUR ============ */}
                <Section
                    id="alur"
                    judul="Langkah menjadi mahasiswa baru"
                    sub="Seluruh proses dilakukan online lewat portal pendaftaran. Ikuti urutan dari atas ke bawah."
                    className="bg-[#e8decd]/45"
                >
                    {saved.length > 0 ? (
                        <AlurRegistrasi tahap={saved} />
                    ) : (
                        <div className="flex flex-col items-center justify-center rounded-3xl border border-dashed border-[#e8decd] bg-white px-5 py-12 text-center sm:px-6 sm:py-16">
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
                    <JadwalPendaftaran waktuPendaftaran={waktuPendaftaran} />
                </Section>

                {/* ============ BIAYA & BEASISWA ============ */}
                <Section
                    id="beasiswa"
                    judul="Biaya kuliah dan beasiswa"
                    className="bg-[#f3f6f5]"
                >
                    <div className="grid gap-4 sm:gap-6 lg:grid-cols-2">
                        <div className="rounded-3xl bg-white p-6 sm:p-8 md:p-10">
                            <h3 className="text-xl font-bold sm:text-2xl">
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
                                className="mt-6 inline-flex items-center gap-2 rounded-full bg-[#0f7134] px-5 py-3 font-semibold text-white transition hover:bg-[#0c5c2a] sm:px-6"
                            >
                                <Icon
                                    name="chat"
                                    className="h-5 w-5 shrink-0"
                                />
                                Tanya biaya via WhatsApp
                            </a>
                        </div>
                        <div className="rounded-3xl bg-[#0f7134] p-6 text-white sm:p-8 md:p-10">
                            <h3 className="text-xl font-bold sm:text-2xl">
                                Beasiswa
                            </h3>
                            {beasiswa.length > 0 ? (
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
                                            {b.nama}
                                        </li>
                                    ))}
                                </ul>
                            ) : (
                                <div className="mt-6 flex flex-col items-center gap-3 rounded-2xl border border-dashed border-[#e8decd] bg-[#f3f6f5] px-5 py-8 text-center sm:px-6">
                                    <span className="grid h-12 w-12 place-items-center rounded-full bg-[#ffb652]/25 text-[#8a4a00]">
                                        <Icon name="cap" className="h-6 w-6" />
                                    </span>
                                    <p className="font-semibold text-neutral-800">
                                        Informasi beasiswa belum tersedia
                                    </p>
                                    <p className="max-w-xs text-sm text-neutral-600">
                                        Daftar beasiswa akan ditampilkan di sini
                                        setelah dipublikasikan. Silakan cek
                                        kembali nanti.
                                    </p>
                                </div>
                            )}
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
                <section className="px-4 pb-14 sm:px-6 sm:pb-20 md:px-16 md:pb-28">
                    <div className="relative mx-auto max-w-6xl overflow-hidden rounded-[2rem] bg-[#0f7134] px-6 py-12 text-white sm:px-8 sm:py-16 md:px-16 md:py-20">
                        <div className="pointer-events-none absolute -top-24 -right-24 h-72 w-72 rounded-full bg-[#ffb652]/25" />
                        <div className="pointer-events-none absolute right-40 -bottom-32 h-64 w-64 rounded-full bg-[#c96517]/30" />
                        <div className="relative max-w-2xl">
                            <h2 className="text-3xl leading-tight font-bold sm:text-4xl md:text-5xl">
                                Siap menjadi bagian dari kampus kami?
                            </h2>
                            <p className="mt-4 text-base text-white/85 sm:text-lg md:text-xl">
                                Buat akun, isi formulir, dan selesaikan
                                pendaftaranmu hari ini.
                            </p>
                            <div className="mt-8 flex flex-wrap gap-3">
                                <a
                                    href={site.daftar_url ?? '#'}
                                    className="rounded-full bg-[#ffb652] px-6 py-3 font-semibold text-[#3b1d00] transition hover:bg-[#ffc574] sm:px-7 sm:py-3.5"
                                >
                                    Daftar sekarang
                                </a>
                                <a
                                    href={WA_LINK}
                                    target="_blank"
                                    rel="noreferrer"
                                    className="rounded-full border border-white/50 px-6 py-3 font-semibold transition hover:bg-white/15 sm:px-7 sm:py-3.5"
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
                    className="fixed right-4 bottom-4 z-50 grid h-12 w-12 place-items-center rounded-full bg-[#c96517] text-white shadow-lg shadow-black/25 transition hover:scale-110 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#c96517] sm:right-5 sm:bottom-5 sm:h-14 sm:w-14"
                >
                    <Icon name="chat" className="h-6 w-6 sm:h-7 sm:w-7" />
                </a>
            </PageBackground>
        </>
    );
}
