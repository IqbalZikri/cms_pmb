import { Link } from '@inertiajs/react';
import {
    ArrowRight,
    BookOpen,
    GraduationCap,
    Sparkles,
    Check,
    X,
} from 'lucide-react';
import { motion, MotionConfig } from 'motion/react';
import { Prodi } from '@/types/prodi';

// ======================================================
// ANIMATION VARIANTS
// ======================================================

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

const staggerContainer = {
    hidden: {},
    visible: {
        transition: {
            staggerChildren: 0.12,
        },
    },
};

interface Props {
    programProfesi: Prodi[];
}

// ======================================================
// MAIN COMPONENT
// ======================================================

export default function ProgramProfesiPage({ programProfesi }: Props) {
    return (
        <MotionConfig reducedMotion="user">
            <main>
                {/* ==================================================
                    HERO SECTION
                ================================================== */}

                <section className="relative isolate overflow-hidden bg-[#073D20] text-white">
                    <motion.img
                        src="/gedung/DSC06345.jpg"
                        alt="Gedung Universitas Cendekia Abditama"
                        className="absolute inset-0 -z-20 size-full object-cover object-center"
                        initial={{ scale: 1.12 }}
                        animate={{ scale: 1 }}
                        transition={{
                            duration: 3,
                            ease: 'easeOut',
                        }}
                    />

                    <div className="absolute inset-0 -z-10 bg-black/75" />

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

                    <div className="relative page-shell grid items-center gap-12 py-20 md:min-h-[500px] md:grid-cols-[1.2fr_0.8fr] md:py-24">
                        <motion.div
                            initial="hidden"
                            animate="visible"
                            variants={staggerContainer}
                        >
                            <motion.div
                                variants={fadeUp}
                                className="mb-6 inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/10 px-4 py-2 backdrop-blur-md"
                            >
                                <Sparkles className="size-4 text-[#D8B66A]" />

                                <span className="eyebrow text-[#E7D5A9] md:text-xl">
                                    Pendidikan Profesi UCA
                                </span>
                            </motion.div>

                            <motion.h1
                                variants={fadeUp}
                                className="font-display max-w-3xl text-4xl leading-tight font-semibold md:text-6xl"
                            >
                                Program Profesi,
                                <span className="block text-[#D8B66A] italic">
                                    Siap Menjadi Profesional.
                                </span>
                            </motion.h1>

                            <motion.p
                                variants={fadeUp}
                                className="mt-6 max-w-xl text-sm leading-7 text-white/70 md:text-xl"
                            >
                                Kembangkan keterampilan dan kompetensi
                                profesional melalui pendidikan profesi
                                Universitas Cendekia Abditama. Persiapkan dirimu
                                untuk menghadapi tantangan dunia kerja dengan
                                keahlian yang terarah.
                            </motion.p>

                            <motion.div
                                variants={fadeUp}
                                className="mt-8 flex flex-wrap gap-3"
                            >
                                <motion.a
                                    href="#daftar-program"
                                    whileHover={{ scale: 1.05, y: -3 }}
                                    whileTap={{ scale: 0.96 }}
                                    className="inline-flex items-center gap-2 rounded-md bg-[#D8B66A] px-6 py-3 text-sm font-bold text-[#073D20] transition-colors hover:bg-[#E9CF91] md:text-xl"
                                >
                                    Jelajahi Program Profesi
                                    <ArrowRight className="size-6" />
                                </motion.a>

                                <Link
                                    href="/panduan"
                                    className="inline-flex items-center gap-2 rounded-md border border-white/25 px-6 py-3 text-sm font-semibold text-white transition-colors hover:bg-white/10 md:text-xl"
                                >
                                    Panduan Pendaftaran
                                </Link>
                            </motion.div>
                        </motion.div>

                        {/* HERO ILLUSTRATION */}

                        <motion.div
                            className="relative hidden md:block"
                            initial={{ opacity: 0, scale: 0.8, x: 40 }}
                            animate={{ opacity: 1, scale: 1, x: 0 }}
                            transition={{
                                duration: 1,
                                delay: 0.4,
                                ease: 'easeOut',
                            }}
                        >
                            <div className="absolute -inset-10 rounded-full border border-[#D8B66A]/10" />

                            <div className="relative mx-auto flex aspect-square max-w-[340px] items-center justify-center rounded-full bg-white/5 backdrop-blur-sm">
                                <div className="flex size-56 items-center justify-center rounded-full border border-[#D8B66A]/40 bg-[#D8B66A]/10">
                                    <GraduationCap
                                        className="size-28 text-[#D8B66A]"
                                        strokeWidth={1}
                                    />
                                </div>

                                <motion.div
                                    animate={{ y: [0, -12, 0] }}
                                    transition={{
                                        duration: 3,
                                        repeat: Infinity,
                                        ease: 'easeInOut',
                                    }}
                                    className="absolute top-10 -right-2 rounded-xl border border-white/10 bg-white/10 p-4 backdrop-blur-md"
                                >
                                    <BookOpen className="size-7 text-[#D8B66A]" />
                                </motion.div>

                                <motion.div
                                    animate={{ y: [0, 12, 0] }}
                                    transition={{
                                        duration: 3.5,
                                        repeat: Infinity,
                                        ease: 'easeInOut',
                                    }}
                                    className="absolute -bottom-1 left-0 rounded-xl border border-white/10 bg-white/10 p-4 backdrop-blur-md"
                                >
                                    <Sparkles className="size-7 text-[#D8B66A]" />
                                </motion.div>
                            </div>
                        </motion.div>
                    </div>

                    <div className="absolute bottom-0 left-0 h-1 w-full bg-gradient-to-r from-transparent via-[#D8B66A] to-transparent" />
                </section>

                {/* ==================================================
                    DAFTAR PROGRAM PROFESI
                ================================================== */}

                <section
                    id="daftar-program"
                    className="scroll-mt-20 bg-[var(--surface)] section-pad"
                >
                    <div className="page-shell">
                        <motion.div
                            initial="hidden"
                            whileInView="visible"
                            viewport={{ once: true, amount: 0.3 }}
                            variants={staggerContainer}
                            className="flex flex-col justify-between gap-6 md:flex-row md:items-end"
                        >
                            <div>
                                <motion.span
                                    variants={fadeUp}
                                    className="text-xl font-bold text-primary"
                                >
                                    Akademik UCA
                                </motion.span>

                                <motion.h2
                                    variants={fadeUp}
                                    className="font-display mt-3 text-3xl font-semibold text-foreground md:text-4xl"
                                >
                                    Program Pendidikan Profesi
                                </motion.h2>

                                <motion.p
                                    variants={fadeUp}
                                    className="mt-3 max-w-xl text-sm leading-7 text-muted-foreground md:text-xl"
                                >
                                    Temukan program pendidikan profesi untuk
                                    mengembangkan kompetensi, keterampilan, dan
                                    kesiapan menghadapi dunia profesional.
                                </motion.p>
                            </div>

                            <motion.div
                                variants={fadeUp}
                                className="text-lg text-muted-foreground"
                            >
                                <strong className="text-primary">
                                    {programProfesi.length}
                                </strong>{' '}
                                Program Studi
                            </motion.div>
                        </motion.div>

                        {/* PROGRAM STUDI TABLE */}

                        {programProfesi.length > 0 ? (
                            <motion.div
                                initial="hidden"
                                whileInView="visible"
                                viewport={{
                                    once: true,
                                    amount: 0.1,
                                }}
                                variants={staggerContainer}
                                className="mt-10 overflow-hidden rounded-2xl border border-border bg-card shadow-sm"
                            >
                                <motion.div
                                    variants={fadeUp}
                                    className="flex flex-col justify-between gap-3 bg-linear-to-r from-[#4db57e] to-[#347758] p-6 md:flex-row md:items-center md:p-8"
                                >
                                    <div>
                                        <div className="flex items-center gap-2 text-sm font-semibold text-white md:text-lg">
                                            <GraduationCap className="size-5" />
                                            Pendidikan Profesional
                                        </div>

                                        <h3 className="font-display mt-3 text-2xl font-semibold text-white md:text-3xl">
                                            Program Profesi
                                        </h3>

                                        <p className="mt-2 text-sm text-white/80 md:text-base">
                                            Pilihan program pendidikan profesi
                                            Universitas Cendekia Abditama.
                                        </p>
                                    </div>

                                    <div className="flex items-center gap-3">
                                        <span className="rounded-lg border border-white/20 bg-white/10 px-4 py-2 text-sm font-semibold text-white md:text-base">
                                            {programProfesi.length} Program
                                            Studi
                                        </span>
                                    </div>
                                </motion.div>

                                <div className="border-t border-border">
                                    <div className="flex flex-col justify-between gap-2 px-6 py-5 sm:flex-row sm:items-center md:px-8">
                                        <div>
                                            <h4 className="font-display text-lg font-semibold text-foreground md:text-xl">
                                                Daftar Program Studi
                                            </h4>

                                            <p className="mt-1 text-xs text-muted-foreground md:text-lg">
                                                Informasi program studi,
                                                fakultas, akreditasi, dan
                                                pilihan perkuliahan.
                                            </p>
                                        </div>

                                        <span className="text-xs font-medium text-muted-foreground md:text-base">
                                            Jenjang Profesi
                                        </span>
                                    </div>

                                    <div className="overflow-x-auto">
                                        <table className="w-full min-w-[950px] border-collapse text-left">
                                            <thead>
                                                <tr className="bg-muted/60 text-center text-xs font-semibold tracking-wide text-muted-foreground uppercase md:text-base">
                                                    <th
                                                        rowSpan={2}
                                                        className="border border-border px-6 py-4 md:px-8"
                                                    >
                                                        No.
                                                    </th>

                                                    <th
                                                        rowSpan={2}
                                                        className="border border-border px-6 py-4"
                                                    >
                                                        Program Studi
                                                    </th>

                                                    <th
                                                        rowSpan={2}
                                                        className="border border-border px-6 py-4"
                                                    >
                                                        Fakultas
                                                    </th>

                                                    <th
                                                        rowSpan={2}
                                                        className="border border-border px-6 py-4"
                                                    >
                                                        Akreditasi
                                                    </th>

                                                    <th
                                                        colSpan={2}
                                                        className="border border-border px-6 py-3"
                                                    >
                                                        Jalur Masuk
                                                    </th>

                                                    <th
                                                        colSpan={2}
                                                        className="border border-border px-6 py-3"
                                                    >
                                                        Jenis Kelas
                                                    </th>
                                                </tr>

                                                <tr className="bg-muted/40 text-center text-xs font-semibold text-muted-foreground md:text-sm">
                                                    <th className="border border-border px-5 py-3">
                                                        Reguler
                                                    </th>

                                                    <th className="border border-border px-5 py-3">
                                                        RPL
                                                    </th>

                                                    <th className="border border-border px-5 py-3">
                                                        Reguler
                                                    </th>

                                                    <th className="border border-border px-5 py-3">
                                                        Hybrid
                                                    </th>
                                                </tr>
                                            </thead>

                                            <tbody className="divide-y divide-border">
                                                {programProfesi.map(
                                                    (prodi, index) => (
                                                        <motion.tr
                                                            key={prodi.id}
                                                            variants={fadeUp}
                                                            className="transition-colors hover:bg-muted/30"
                                                        >
                                                            <td className="border border-border px-6 py-6 text-center text-sm text-muted-foreground md:px-8 md:py-8 md:text-lg">
                                                                {String(
                                                                    index + 1,
                                                                ).padStart(
                                                                    2,
                                                                    '0',
                                                                )}
                                                            </td>

                                                            <td className="border border-border px-6 py-5">
                                                                <div className="flex items-center justify-center gap-3 text-center font-semibold text-primary md:text-lg">
                                                                    {
                                                                        prodi.nm_prodi
                                                                    }
                                                                </div>
                                                            </td>

                                                            <td className="border border-border px-6 py-5">
                                                                <div className="flex w-full justify-center text-center text-sm font-medium text-foreground md:text-base">
                                                                    {prodi
                                                                        .fakultas
                                                                        ?.nm_fakultas ??
                                                                        'Belum tersedia'}
                                                                </div>
                                                            </td>

                                                            <td className="border border-border px-6 py-5">
                                                                <span className="flex w-full justify-center rounded-md px-3 py-1.5 text-center text-xs font-semibold text-emerald-800 md:text-base">
                                                                    {prodi.akreditasi ||
                                                                        'Belum tersedia'}
                                                                </span>
                                                            </td>

                                                            <td className="border border-border px-5 py-5 text-center">
                                                                {prodi.tersedia_reguler_jalur_masuk ? (
                                                                    <Check className="mx-auto size-7 text-emerald-600" />
                                                                ) : (
                                                                    <X className="mx-auto size-7 text-muted-foreground/40" />
                                                                )}
                                                            </td>

                                                            <td className="border border-border px-5 py-5 text-center">
                                                                {prodi.tersedia_rpl_jalur_masuk ? (
                                                                    <Check className="mx-auto size-7 text-emerald-600" />
                                                                ) : (
                                                                    <X className="mx-auto size-7 text-muted-foreground/40" />
                                                                )}
                                                            </td>

                                                            <td className="border border-border px-5 py-5 text-center">
                                                                {prodi.tersedia_reguler_jenis_kelas ? (
                                                                    <Check className="mx-auto size-7 text-emerald-600" />
                                                                ) : (
                                                                    <X className="mx-auto size-7 text-muted-foreground/40" />
                                                                )}
                                                            </td>

                                                            <td className="border border-border px-5 py-5 text-center">
                                                                {prodi.tersedia_hybrid_jenis_kelas ? (
                                                                    <Check className="mx-auto size-7 text-emerald-600" />
                                                                ) : (
                                                                    <X className="mx-auto size-7 text-muted-foreground/40" />
                                                                )}
                                                            </td>
                                                        </motion.tr>
                                                    ),
                                                )}
                                            </tbody>
                                        </table>
                                    </div>
                                </div>
                            </motion.div>
                        ) : (
                            <div className="mt-10 rounded-2xl border border-dashed border-border bg-card px-6 py-16 text-center">
                                <GraduationCap className="mx-auto size-12 text-muted-foreground/50" />

                                <h3 className="font-display mt-4 text-xl font-semibold text-foreground md:text-2xl">
                                    Belum ada program profesi
                                </h3>

                                <p className="mt-2 text-sm text-muted-foreground md:text-xl">
                                    Informasi program pendidikan profesi akan
                                    segera ditampilkan di halaman ini.
                                </p>
                            </div>
                        )}
                    </div>
                </section>

                {/* ==================================================
                    CTA
                ================================================== */}

                <section className="section-pad">
                    <div className="page-shell">
                        <motion.div
                            initial={{
                                opacity: 0,
                                y: 40,
                                scale: 0.97,
                            }}
                            whileInView={{
                                opacity: 1,
                                y: 0,
                                scale: 1,
                            }}
                            viewport={{ once: true, amount: 0.25 }}
                            transition={{ duration: 0.7 }}
                            className="relative overflow-hidden rounded-2xl bg-[#0f7134] px-6 py-12 text-center text-white md:px-12 md:py-16"
                        >
                            <div className="absolute inset-0 bg-heritage-pattern opacity-20" />

                            <motion.div
                                animate={{ rotate: 360 }}
                                transition={{
                                    duration: 60,
                                    repeat: Infinity,
                                    ease: 'linear',
                                }}
                                className="absolute -right-16 -bottom-32 size-80 rounded-full border border-[#D8B66A]/20"
                            />

                            <div className="relative mx-auto max-w-2xl">
                                <span className="eyebrow text-[#D8B66A] md:text-xl">
                                    Langkah Selanjutnya
                                </span>

                                <h2 className="font-display mt-4 text-xl font-semibold md:text-5xl">
                                    Kembangkan Keahlianmu
                                    <span className="block text-[#D8B66A] italic">
                                        Jadilah Profesional.
                                    </span>
                                </h2>

                                <p className="mt-5 text-sm leading-7 text-white/70 md:text-xl">
                                    Persiapkan dirimu menjadi tenaga profesional
                                    yang kompeten dan berdaya saing bersama
                                    Universitas Cendekia Abditama.
                                </p>

                                <div className="mt-8 flex flex-wrap justify-center gap-3">
                                    <Link
                                        href="/panduan"
                                        className="inline-flex items-center gap-2 rounded-md bg-[#D8B66A] px-6 py-3 text-sm font-bold text-[#073D20] transition-colors hover:bg-[#E9CF91] md:text-xl"
                                    >
                                        Mulai Pendaftaran
                                        <ArrowRight className="size-6" />
                                    </Link>

                                    <Link
                                        href="/kontak"
                                        className="inline-flex items-center rounded-md border border-white/25 px-6 py-3 text-sm font-semibold transition-colors hover:bg-white/10 md:text-xl"
                                    >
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
