import { Link } from '@inertiajs/react';
import { ArrowRight, BookOpen, GraduationCap, Sparkles } from 'lucide-react';
import { motion, MotionConfig } from 'motion/react';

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

// ======================================================
// MAIN COMPONENT
// ======================================================

export default function ProgramInternasionalPage() {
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
                                    Pendidikan Internasional UCA
                                </span>
                            </motion.div>

                            <motion.h1
                                variants={fadeUp}
                                className="font-display max-w-3xl text-4xl leading-tight font-semibold md:text-6xl"
                            >
                                Raih Pengalaman Akademik
                                <span className="block text-[#D8B66A] italic">
                                    Bertaraf Internasional.
                                </span>
                            </motion.h1>

                            <motion.p
                                variants={fadeUp}
                                className="mt-6 max-w-xl text-sm leading-7 text-white/70 md:text-xl"
                            >
                                Perluas wawasan dan pengalaman akademik melalui
                                pendidikan berperspektif global bersama
                                Universitas Cendekia Abditama. Persiapkan dirimu
                                untuk menghadapi tantangan dunia internasional
                                dengan pengetahuan dan kompetensi yang unggul.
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
                                    Jelajahi Program Internasional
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
                    DAFTAR PROGRAM INTERNASIONAL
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
                                    Program Pendidikan Internasional
                                </motion.h2>

                                <motion.p
                                    variants={fadeUp}
                                    className="mt-3 max-w-xl text-sm leading-7 text-muted-foreground md:text-xl"
                                >
                                    Temukan kesempatan pendidikan berwawasan
                                    global untuk memperluas pengalaman akademik,
                                    meningkatkan kompetensi, dan mempersiapkan
                                    diri menghadapi lingkungan internasional.
                                </motion.p>
                            </div>
                        </motion.div>

                        {/* PROGRAM INTERNASIONAL - EMPTY STATE */}

                        <motion.div
                            initial="hidden"
                            whileInView="visible"
                            viewport={{ once: true, amount: 0.3 }}
                            variants={fadeUp}
                            className="mt-10 flex flex-col gap-1 rounded-2xl border border-dashed border-border bg-card px-6 py-16 text-center items-center"
                        >
                            <div className="flex size-19 items-center justify-center text-center rounded-full bg-[var(--surface)]">
                                <GraduationCap className="size-12 text-muted-foreground/50" />
                                {/* <BookOpen className="size-10 text-muted-foreground/50" /> */}
                            </div>

                            <h3 className="font-display mt-4 text-3xl font-semibold text-foreground">
                                Belum Ada Program Internasional
                            </h3>

                            <p className="mx-auto mt-2 max-w-lg text-sm leading-7 text-muted-foreground md:text-lg">
                                Informasi mengenai program pendidikan
                                internasional Universitas Cendekia Abditama akan
                                segera tersedia. Silakan kunjungi kembali
                                halaman ini untuk mendapatkan informasi terbaru.
                            </p>
                        </motion.div>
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
                                <span className="eyebrow text-[#D8B66A] md:text-lg">
                                    Langkah Selanjutnya
                                </span>

                                <h2 className="font-display mt-4 text-3xl font-semibold md:text-5xl">
                                    Perluas Wawasanmu
                                    <span className="block text-[#D8B66A] italic">
                                        Raih Peluang Global.
                                    </span>
                                </h2>

                                <p className="mt-5 text-sm leading-7 text-white/70 md:text-lg">
                                    Wujudkan potensi dan perluas pengalaman
                                    akademikmu bersama Universitas Cendekia
                                    Abditama. Hubungi kami untuk mendapatkan
                                    informasi lebih lanjut mengenai program
                                    internasional.
                                </p>

                                <div className="mt-8 flex flex-wrap justify-center gap-3">
                                    <Link
                                        href="/panduan"
                                        className="inline-flex items-center gap-2 rounded-md bg-[#D8B66A] px-6 py-3 text-sm font-bold text-[#073D20] transition-colors hover:bg-[#E9CF91] md:text-xl"
                                    >
                                        Panduan Pendaftaran
                                        <ArrowRight className="size-4" />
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
