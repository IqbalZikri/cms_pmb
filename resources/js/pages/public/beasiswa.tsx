import { useState } from 'react';
import { Head } from '@inertiajs/react';
import { motion, AnimatePresence } from 'motion/react';
import {
    ArrowDown,
    ArrowRight,
    ArrowUpRight,
    CheckCircle2,
    ChevronRight,
    Clock,
    ExternalLink,
    FileCheck,
    Inbox,
    ScrollText,
    ShieldCheck,
    Sparkles,
    Star,
    Wallet,
} from 'lucide-react';
import { Ikon } from '@/lib/beasiswa-icons';
import type { KategoriBeasiswa } from '@/types/program-beasiswa';

interface Props {
    kategori: KategoriBeasiswa[];
}

// true jika array ada dan berisi minimal satu item
const ada = (items?: unknown[] | null) => !!items && items.length > 0;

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

export default function Beasiswa({ kategori }: Props) {
    // null = belum dipilih, otomatis memakai item pertama
    const [kategoriAktif, setKategoriAktif] = useState<number | null>(null);
    const [beasiswaAktif, setBeasiswaAktif] = useState<number | null>(null);

    const kategoriTerpilih =
        kategori.find((item) => item.id === kategoriAktif) ?? kategori[0];

    const daftarKategoriAktif = kategoriTerpilih?.programs ?? [];

    const beasiswaTerpilih =
        daftarKategoriAktif.find((item) => item.id === beasiswaAktif) ??
        daftarKategoriAktif[0];

    const ubahKategori = (id: number) => {
        setKategoriAktif(id);
        setBeasiswaAktif(null); // kembali ke program pertama di kategori baru
    };

    return (
        <>
            <Head title="Beasiswa" />

            <main className="overflow-hidden bg-[var(--surface)]">
                {/* ==================================================
                    HERO
                ================================================== */}

                <section className="relative isolate overflow-hidden bg-[var(--forest)] text-white">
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

                    <motion.div
                        className="absolute inset-0 z-10 bg-black/65"
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        transition={{ duration: 1.2 }}
                    />

                    <div className="absolute inset-0 z-10 bg-heritage-pattern opacity-10" />
                    <div className="absolute -top-32 -right-24 z-10 size-96 rounded-full border border-white/10" />
                    <div className="absolute -top-16 -right-10 z-10 size-64 rounded-full border border-white/10" />

                    <div className="relative z-20 page-shell section-pad">
                        <motion.div
                            initial={{ opacity: 0, y: 24 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ duration: 0.6 }}
                            className="max-w-3xl"
                        >
                            <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/10 px-4 py-2 backdrop-blur-md">
                                <Sparkles className="size-4 text-[#D8B66A]" />

                                <span className="eyebrow text-[#E7D5A9] md:text-lg">
                                    Beasiswa UCA
                                </span>
                            </div>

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
                                memiliki keterbatasan ekonomi, dan berbagai
                                latar belakang lainnya.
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
                            mekanisme seleksi, serta ketentuan pembiayaan
                            sebelum melakukan pendaftaran.
                        </p>
                    </div>
                </section>

                {/* ==================================================
                    DAFTAR BEASISWA
                ================================================== */}

                <section
                    id="daftar-beasiswa"
                    className="page-shell scroll-mt-20 pb-20 md:pb-28"
                >
                    <div className="mb-10">
                        <span className="eyebrow text-[var(--amber)] md:text-xl">
                            Jenis Beasiswa
                        </span>

                        <h2 className="mt-3 text-3xl font-[var(--font-display)] text-[var(--ink)] md:text-4xl">
                            Temukan Beasiswa yang Sesuai
                        </h2>

                        <p className="mt-4 max-w-2xl text-lg leading-8 text-muted-foreground">
                            Pilih kelompok program beasiswa untuk melihat
                            berbagai pilihan bantuan pendidikan yang tersedia
                            di Universitas Cendekia Abditama.
                        </p>
                    </div>

                    {kategori.length === 0 ? (
                        /* EMPTY STATE */
                        <div className="flex flex-col items-center rounded-3xl border border-dashed border-border bg-card px-6 py-16 text-center">
                            <div className="flex size-14 items-center justify-center rounded-2xl bg-[var(--gold)]/20 text-[var(--forest)]">
                                <Inbox size={27} />
                            </div>

                            <h3 className="mt-6 text-xl font-bold md:text-2xl">
                                Informasi beasiswa belum tersedia
                            </h3>

                            <p className="mt-3 max-w-md text-sm leading-7 text-muted-foreground md:text-xl">
                                Program beasiswa akan ditampilkan di sini
                                setelah dipublikasikan oleh panitia PMB.
                            </p>
                        </div>
                    ) : (
                        <>
                            {/* CATEGORY CARDS */}

                            <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
                                {kategori.map((kat, index) => {
                                    const aktif =
                                        kategoriTerpilih?.id === kat.id;

                                    return (
                                        <motion.button
                                            key={kat.id}
                                            type="button"
                                            onClick={() => ubahKategori(kat.id)}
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
                                                    <Ikon
                                                        name={kat.icon}
                                                        size={23}
                                                    />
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
                                                {kat.nama
                                                    .split('Cendekia')
                                                    .map(
                                                        (bagian, i, array) => (
                                                            <span key={i}>
                                                                {bagian}
                                                                {i <
                                                                    array.length -
                                                                        1 && (
                                                                    <span className="text-3xl font-bold">
                                                                        Cendekia
                                                                    </span>
                                                                )}
                                                            </span>
                                                        ),
                                                    )}
                                            </h3>

                                            {kat.slogan && (
                                                <p
                                                    className={`mt-2 text-xs leading-6 md:text-lg ${
                                                        aktif
                                                            ? 'text-white/70'
                                                            : 'text-muted-foreground'
                                                    }`}
                                                >
                                                    {kat.slogan}
                                                </p>
                                            )}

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
                                            <Ikon
                                                name={kategoriTerpilih.icon}
                                                size={28}
                                            />
                                        </div>

                                        <div>
                                            <span className="text-xs font-semibold tracking-widest text-[var(--gold)] uppercase md:text-base">
                                                Program Beasiswa
                                            </span>

                                            <h3 className="mt-1 text-2xl font-[var(--font-display)] font-semibold md:text-3xl">
                                                {kategoriTerpilih.nama}
                                            </h3>

                                            {kategoriTerpilih.slogan && (
                                                <p className="mt-1 text-sm text-white/65 md:text-lg">
                                                    {kategoriTerpilih.slogan}
                                                </p>
                                            )}
                                        </div>
                                    </div>

                                    {kategoriTerpilih.deskripsi && (
                                        <p className="mt-6 max-w-3xl text-sm leading-8 text-white/70 md:text-lg">
                                            {kategoriTerpilih.deskripsi}
                                        </p>
                                    )}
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
                                        {daftarKategoriAktif.length} program
                                        tersedia
                                    </span>
                                </div>

                                <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
                                    {daftarKategoriAktif.map((item, index) => {
                                        const aktif =
                                            beasiswaTerpilih?.id === item.id;

                                        return (
                                            <motion.button
                                                key={item.id}
                                                type="button"
                                                onClick={() =>
                                                    setBeasiswaAktif(item.id)
                                                }
                                                initial={{ opacity: 0, y: 20 }}
                                                animate={{ opacity: 1, y: 0 }}
                                                transition={{
                                                    delay: index * 0.07,
                                                }}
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
                                                        <Ikon
                                                            name={item.icon}
                                                            size={22}
                                                        />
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
                                                        <Ikon
                                                            name={
                                                                beasiswaTerpilih.icon
                                                            }
                                                            size={30}
                                                        />
                                                    </div>

                                                    <div>
                                                        <span className="text-xs font-semibold tracking-widest text-[var(--gold)] uppercase md:text-lg">
                                                            Detail Program
                                                            Beasiswa
                                                        </span>

                                                        <h3 className="mt-2 text-2xl font-[var(--font-display)] font-semibold md:text-3xl">
                                                            {beasiswaTerpilih.nama}
                                                        </h3>

                                                        {beasiswaTerpilih.slogan && (
                                                            <p className="mt-2 text-sm text-white/65 md:text-lg">
                                                                {
                                                                    beasiswaTerpilih.slogan
                                                                }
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
                                                            {ada(
                                                                beasiswaTerpilih.persyaratan,
                                                            )
                                                                ? `${beasiswaTerpilih.persyaratan?.length} Ketentuan`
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
                                                            Sesuai Ketentuan
                                                            Beasiswa
                                                        </p>
                                                    </div>
                                                </div>
                                            </div>
                                        </div>

                                        {/* DETAIL CONTENT */}

                                        <div className="grid gap-5 lg:grid-cols-2">
                                            <DetailSection
                                                title="Ketentuan Umum"
                                                icon={ShieldCheck}
                                                items={
                                                    beasiswaTerpilih.ketentuan_umum ??
                                                    []
                                                }
                                            />

                                            <DetailSection
                                                title="Persyaratan Pendaftaran"
                                                icon={FileCheck}
                                                items={
                                                    beasiswaTerpilih.persyaratan ??
                                                    []
                                                }
                                                variant="number"
                                            />

                                            <DetailSection
                                                title="Mekanisme dan Seleksi"
                                                icon={ScrollText}
                                                items={
                                                    beasiswaTerpilih.seleksi ??
                                                    []
                                                }
                                                variant="number"
                                            />

                                            <DetailSection
                                                title="Keunggulan Beasiswa"
                                                icon={Star}
                                                items={
                                                    beasiswaTerpilih.keunggulan ??
                                                    []
                                                }
                                            />

                                            <DetailSection
                                                title="Tahapan Pendaftaran"
                                                icon={ArrowRight}
                                                items={
                                                    beasiswaTerpilih.mekanisme ??
                                                    []
                                                }
                                                variant="number"
                                            />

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
                                                        {
                                                            beasiswaTerpilih.pelaksanaan
                                                        }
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
                                                            {
                                                                beasiswaTerpilih.pembiayaan
                                                            }
                                                        </p>
                                                    </div>
                                                </div>
                                            </div>
                                        )}

                                        {/* CATATAN */}

                                        {ada(beasiswaTerpilih.catatan) && (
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
                                                            {beasiswaTerpilih.catatan?.map(
                                                                (
                                                                    catatan,
                                                                    index,
                                                                ) => (
                                                                    <li
                                                                        key={
                                                                            index
                                                                        }
                                                                        className="text-sm leading-7 text-muted-foreground"
                                                                    >
                                                                        {
                                                                            catatan
                                                                        }
                                                                    </li>
                                                                ),
                                                            )}
                                                        </ul>
                                                    </div>
                                                </div>
                                            </div>
                                        )}

                                        {/* PROSEDUR */}

                                        {beasiswaTerpilih.status_prosedur && (
                                            <div className="mt-5 rounded-2xl border border-dashed border-border bg-card p-6 sm:p-8">
                                                <div className="flex items-start gap-4">
                                                    <div className="flex size-11 shrink-0 items-center justify-center rounded-xl bg-[var(--forest)]/10 text-[var(--forest)]">
                                                        <ScrollText size={22} />
                                                    </div>

                                                    <div>
                                                        <h4 className="font-bold text-[var(--ink)] md:text-lg">
                                                            Alur Penerimaan
                                                            Beasiswa
                                                        </h4>

                                                        <p className="mt-2 text-sm leading-7 text-muted-foreground md:text-lg">
                                                            {
                                                                beasiswaTerpilih.status_prosedur
                                                            }
                                                        </p>
                                                    </div>
                                                </div>
                                            </div>
                                        )}

                                        {/* TAUTAN RESMI */}

                                        {ada(beasiswaTerpilih.tautan) && (
                                            <div className="mt-5 rounded-2xl border border-border bg-card p-6 sm:p-8">
                                                <div className="mb-5 flex items-center gap-3">
                                                    <div className="flex size-10 items-center justify-center rounded-xl bg-[var(--forest)]/10 text-[var(--forest)]">
                                                        <ExternalLink
                                                            size={20}
                                                        />
                                                    </div>

                                                    <h4 className="text-lg font-bold text-[var(--ink)]">
                                                        Tautan Pendaftaran dan
                                                        Informasi
                                                    </h4>
                                                </div>

                                                <div className="flex flex-wrap gap-3">
                                                    {beasiswaTerpilih.tautan?.map(
                                                        (tautan) => (
                                                            <a
                                                                key={tautan.url}
                                                                href={tautan.url}
                                                                target="_blank"
                                                                rel="noopener noreferrer"
                                                                className="inline-flex items-center gap-2 rounded-full bg-[var(--forest)] px-5 py-3 text-sm font-semibold text-white transition hover:-translate-y-0.5 hover:bg-[var(--ink)]"
                                                            >
                                                                {tautan.label}
                                                                <ArrowUpRight
                                                                    size={16}
                                                                />
                                                            </a>
                                                        ),
                                                    )}
                                                </div>
                                            </div>
                                        )}
                                    </motion.div>
                                )}
                            </AnimatePresence>
                        </>
                    )}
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
                                Jangan lewatkan kesempatan untuk meraih
                                pendidikan terbaik.
                            </h2>

                            <p className="mt-4 leading-8 text-white/65 md:text-lg">
                                Masih memiliki pertanyaan mengenai persyaratan,
                                mekanisme pendaftaran, atau ketentuan beasiswa?
                                Tim Penerimaan Mahasiswa Baru Universitas
                                Cendekia Abditama siap membantu Anda.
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
        </>
    );
}