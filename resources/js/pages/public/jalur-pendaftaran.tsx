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
import { JalurPendaftaran as JalurPendaftaranTypes } from '@/types/jalur-pendaftaran';
import RichTextContent from '@/components/rich-text-content';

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
function DetailSection({ title, content }: { title: string; content: string }) {
    const [open, setOpen] = useState(false);

    if (!content) return null;

    return (
        <div className="border-t border-border">
            <button
                type="button"
                onClick={() => setOpen(!open)}
                aria-expanded={open}
                className="flex w-full items-center justify-between gap-4 py-4 text-left"
            >
                <span className="font-bold text-foreground md:text-xl">
                    {title}
                </span>
                <ChevronDown
                    size={19}
                    className={`shrink-0 text-[var(--forest)] transition-transform ${open ? 'rotate-180' : ''}`}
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
                        {/* overflow-x-auto: tabel atau konten lebar di rich text bisa digeser di HP */}
                        <div className="overflow-x-auto pb-5">
                            <RichTextContent content={content} />
                        </div>
                    </motion.div>
                )}
            </AnimatePresence>
        </div>
    );
}

interface Props {
    jalurPendaftaran: JalurPendaftaranTypes[];
}

// ========================================
// MAIN COMPONENT
// ========================================

export default function JalurPendaftaran({ jalurPendaftaran }: Props) {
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
                        <div className="grid items-center gap-10 sm:gap-12 lg:grid-cols-[1.1fr_0.9fr] lg:gap-14">
                            <motion.div
                                initial="hidden"
                                animate="visible"
                                variants={reveal}
                                transition={{ duration: 0.7 }}
                            >
                                <div className="inline-flex items-center gap-3 rounded-full border border-white/20 bg-white/10 px-4 py-2">
                                    <span className="size-2 rounded-full bg-[var(--gold)]" />

                                    <span className="text-xs font-semibold tracking-[0.16em] text-white/80 uppercase md:text-lg">
                                        Penerimaan Mahasiswa Baru
                                    </span>
                                </div>

                                <h1 className="mt-6 max-w-2xl text-3xl leading-[1.12] font-[var(--font-display)] font-semibold min-[420px]:text-4xl sm:mt-8 sm:text-5xl lg:text-6xl">
                                    Satu Langkah Menuju{' '}
                                    <span className="text-[var(--gold)]">
                                        Masa Depan
                                    </span>{' '}
                                    yang Lebih Baik.
                                </h1>

                                <p className="mt-5 max-w-xl text-base leading-8 text-white/70 sm:mt-7 sm:text-lg md:text-xl">
                                    Temukan jalur penerimaan mahasiswa baru yang
                                    sesuai dengan potensi dan impianmu. Mulai
                                    perjalanan akademikmu bersama Universitas
                                    Cendekia Abditama.
                                </p>

                                <div className="mt-8 flex flex-wrap gap-3 sm:mt-9 sm:gap-4">
                                    <a
                                        href="#pilihan-jalur"
                                        className="inline-flex w-full items-center justify-center gap-3 rounded-md bg-[var(--gold)] px-6 py-3.5 text-sm font-bold text-[var(--forest)] transition hover:bg-white sm:w-auto sm:justify-start"
                                    >
                                        Temukan Jalurmu
                                        <ArrowRight size={18} />
                                    </a>

                                    <a
                                        href="#alur-pendaftaran"
                                        className="inline-flex w-full items-center justify-center gap-3 rounded-md border border-white/30 px-6 py-3.5 text-sm font-semibold text-white transition hover:bg-white/10 sm:w-auto sm:justify-start"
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

                                <div className="relative overflow-hidden rounded-[2rem] border border-white/15 bg-white/[0.06] p-6 backdrop-blur-sm sm:p-10">
                                    <div className="relative flex min-h-[16rem] flex-col justify-between sm:min-h-[19rem]">
                                        <div>
                                            <div className="flex size-14 items-center justify-center rounded-2xl bg-[var(--gold)] text-[var(--forest)] sm:size-16">
                                                <GraduationCap size={34} />
                                            </div>

                                            <p className="mt-6 text-xs font-medium tracking-[0.2em] text-white/50 uppercase sm:mt-8 sm:text-sm">
                                                Your Journey Starts Here
                                            </p>

                                            <h2 className="mt-3 text-3xl leading-tight font-[var(--font-display)] font-semibold text-white sm:text-4xl">
                                                Raih Impian,
                                                <br />
                                                Bangun Masa Depan.
                                            </h2>
                                        </div>

                                        <div className="mt-8 flex items-center justify-between border-t border-white/15 pt-6 sm:mt-10">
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
                            <div className="mb-8 text-center sm:mb-10">
                                <span className="text-sm font-semibold text-[var(--forest)] md:text-xl">
                                    PILIHAN PENDAFTARAN
                                </span>

                                <h2 className="mt-3 text-2xl font-[var(--font-display)] font-semibold sm:text-3xl">
                                    Temukan Jalur yang Tepat
                                </h2>

                                <p className="mt-4 leading-7 text-muted-foreground md:text-xl">
                                    Informasi lengkap setiap jalur tersedia di
                                    dalam menu berikut.
                                </p>
                            </div>

                            {jalurPendaftaran.length === 0 ? (
                                <motion.div
                                    initial={{ opacity: 0, y: 20 }}
                                    animate={{ opacity: 1, y: 0 }}
                                    transition={{ duration: 0.5 }}
                                    className="rounded-xl border border-dashed border-border bg-card px-5 py-12 text-center sm:px-6 sm:py-20"
                                >
                                    <div className="mx-auto flex size-16 items-center justify-center rounded-2xl bg-[var(--forest)]/10 text-[var(--forest)]">
                                        <FileText size={30} />
                                    </div>

                                    <h3 className="mt-6 text-xl font-[var(--font-display)] font-semibold md:text-2xl">
                                        Jalur pendaftaran belum tersedia
                                    </h3>

                                    <p className="mx-auto mt-3 max-w-md leading-7 text-muted-foreground md:text-lg">
                                        Informasi jalur penerimaan mahasiswa
                                        baru akan segera diumumkan. Silakan
                                        hubungi kami untuk informasi lebih
                                        lanjut.
                                    </p>

                                    <Link
                                        href="/kontak"
                                        className="mt-8 inline-flex items-center gap-3 rounded-md bg-[var(--forest)] px-6 py-3 text-sm font-bold text-white transition hover:bg-[var(--gold)] hover:text-[var(--forest)]"
                                    >
                                        <MessageCircle size={18} />
                                        Hubungi Kami
                                    </Link>
                                </motion.div>
                            ) : (
                                <div className="space-y-3 sm:space-y-4">
                                    {jalurPendaftaran.map((jalur, index) => {
                                        // const Icon = jalur.icon;
                                        const isOpen =
                                            openJalur === String(jalur.id);

                                        return (
                                            <motion.article
                                                key={jalur.id}
                                                layout
                                                className={`overflow-hidden rounded-xl border border-l-4 bg-card transition-colors ${
                                                    isOpen
                                                        ? 'border-[var(--forest)]/40 border-l-[var(--gold)] shadow-md'
                                                        : 'border-border border-l-border'
                                                }`}
                                            >
                                                <button
                                                    type="button"
                                                    onClick={() =>
                                                        setOpenJalur(
                                                            isOpen
                                                                ? null
                                                                : String(
                                                                      jalur.id,
                                                                  ),
                                                        )
                                                    }
                                                    aria-expanded={isOpen}
                                                    className="flex w-full items-center gap-4 p-4 text-left sm:gap-8 sm:p-7"
                                                >
                                                    <span
                                                        className={`text-3xl leading-none font-[var(--font-display)] font-semibold transition-colors sm:text-5xl ${
                                                            isOpen
                                                                ? 'text-[var(--gold)]'
                                                                : 'text-[var(--forest)]/25'
                                                        }`}
                                                    >
                                                        {String(
                                                            index + 1,
                                                        ).padStart(2, '0')}
                                                    </span>

                                                    <div className="min-w-0 flex-1">
                                                        <h3 className="font-semibold break-words sm:text-xl">
                                                            {
                                                                jalur.nm_jalur_pendaftaran
                                                            }
                                                        </h3>

                                                        {jalur.deskripsi && (
                                                            <p className="mt-2 text-sm leading-6 text-muted-foreground md:text-lg">
                                                                {
                                                                    jalur.deskripsi
                                                                }
                                                            </p>
                                                        )}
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

                                                <AnimatePresence
                                                    initial={false}
                                                >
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
                                                            <div className="border-t border-border bg-[var(--surface)] px-4 py-4 sm:px-7 sm:py-5">
                                                                <DetailSection
                                                                    title="Ketentuan Umum"
                                                                    content={
                                                                        jalur.ketentuan_umum
                                                                    }
                                                                />
                                                                <DetailSection
                                                                    title="Jadwal Pelaksanaan"
                                                                    content={
                                                                        jalur.jadwal_pelaksanaan
                                                                    }
                                                                />
                                                                <DetailSection
                                                                    title="Prosedur Pendaftaran"
                                                                    content={
                                                                        jalur.prosedur_pendaftaran
                                                                    }
                                                                />
                                                                <DetailSection
                                                                    title="Ketentuan Seleksi"
                                                                    content={
                                                                        jalur.ketentuan_seleksi
                                                                    }
                                                                />
                                                                <DetailSection
                                                                    title="Ketentuan Pembiayaan"
                                                                    content={
                                                                        jalur.ketentuan_pembiayaan
                                                                    }
                                                                />
                                                            </div>
                                                        </motion.div>
                                                    )}
                                                </AnimatePresence>
                                            </motion.article>
                                        );
                                    })}
                                </div>
                            )}
                        </div>
                    </div>
                </section>

                {/* =================================
                    GENERAL DOCUMENTS
                ================================= */}

                <section className="bg-[var(--surface)] section-pad">
                    <div className="page-shell">
                        <div className="grid items-center gap-10 lg:grid-cols-2 lg:gap-12">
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

                                <h2 className="mt-5 text-2xl leading-tight font-[var(--font-display)] font-semibold sm:text-4xl">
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

                                            <span className="text-sm leading-7 text-muted-foreground md:text-lg">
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
                                <div className="absolute -inset-2 rounded-xl bg-[var(--forest)]/5 sm:-inset-4" />

                                <div className="relative rounded-xl border border-border bg-card p-6 shadow-sm sm:p-10">
                                    <div className="flex size-14 items-center justify-center rounded-2xl bg-[var(--forest)] text-[var(--gold)] sm:size-16">
                                        <FileText size={32} />
                                    </div>

                                    <h3 className="mt-6 text-xl font-[var(--font-display)] font-semibold sm:mt-7 sm:text-2xl">
                                        Lengkapi Persyaratanmu
                                    </h3>

                                    <p className="mt-4 text-sm leading-7 text-muted-foreground md:text-lg">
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
                            className="relative overflow-hidden rounded-xl bg-[var(--forest)] px-5 py-12 text-center text-white sm:px-12 sm:py-20"
                        >
                            <div className="absolute inset-0 bg-heritage-pattern opacity-20" />

                            <div className="absolute -top-20 -right-20 size-64 rounded-full bg-[var(--gold)]/10 blur-3xl" />

                            <div className="relative mx-auto max-w-2xl">
                                <span className="eyebrow text-[var(--gold)] md:text-xl">
                                    Your Future Starts Here
                                </span>

                                <h2 className="mt-5 text-3xl leading-tight font-[var(--font-display)] font-semibold sm:text-4xl md:text-5xl">
                                    Saatnya Mewujudkan
                                    <br />
                                    Impianmu!
                                </h2>

                                <p className="mt-6 text-base leading-8 text-white/70 md:text-xl">
                                    Jangan lewatkan kesempatan untuk melanjutkan
                                    pendidikan dan mengembangkan potensi dirimu.
                                    Mulai langkah pertamamu bersama Universitas
                                    Cendekia Abditama.
                                </p>

                                <div className="mt-8 flex flex-wrap justify-center gap-3 sm:mt-9 sm:gap-4">
                                    <a
                                        href="https://uca.ecampuz.com/eadmisi/"
                                        target="_blank"
                                        rel="noopener noreferrer"
                                        className="inline-flex w-full items-center justify-center gap-3 rounded-md bg-[var(--gold)] px-7 py-3.5 text-sm font-bold text-[var(--forest)] transition hover:bg-white sm:w-auto md:text-xl"
                                    >
                                        Daftar Sekarang
                                        <ArrowRight size={24} />
                                    </a>

                                    <Link
                                        href="/kontak"
                                        className="inline-flex w-full items-center justify-center gap-3 rounded-md border border-white/30 px-7 py-3.5 text-sm font-semibold text-white transition hover:bg-white/10 sm:w-auto md:text-xl"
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