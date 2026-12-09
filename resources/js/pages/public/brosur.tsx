import { motion } from 'motion/react';
import {
    ArrowDownToLine,
    ArrowUpRight,
    BookOpen,
    FileText,
    GraduationCap,
    Sparkles,
} from 'lucide-react';
import { Brosur as typeBrosur } from '@/types/brosur';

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

interface Props {
    brosur: typeBrosur[];
}

export default function Brosur({ brosur }: Props) {
    return (
        <main className="overflow-hidden bg-[var(--surface)]">
            {/* Hero */}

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
                <div className="absolute -top-32 -right-24 z-10 h-96 w-96 rounded-full border border-white/10" />

                <div className="absolute -top-16 -right-10 z-10 h-64 w-64 rounded-full border border-white/10" />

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
                                Brosur
                            </span>
                        </motion.div>

                        <h1 className="text-4xl leading-tight font-[var(--font-display)] font-semibold md:text-6xl">
                            Temukan informasi
                            <span className="block text-[var(--gold)]">
                                dalam satu genggaman.
                            </span>
                        </h1>

                        <p className="mt-6 max-w-2xl text-base leading-8 text-white/75 md:text-lg md:text-xl">
                            Akses berbagai brosur resmi untuk membantu Anda
                            mengenal kampus, program studi, biaya pendidikan,
                            dan informasi penerimaan mahasiswa baru.
                        </p>

                        <a
                            href="#daftar-brosur"
                            className="mt-9 inline-flex items-center gap-3 rounded-full bg-[var(--gold)] px-7 py-3.5 font-semibold text-[var(--ink)] transition hover:-translate-y-1 hover:shadow-xl"
                        >
                            Lihat Brosur
                            <ArrowDownToLine size={18} />
                        </a>
                    </motion.div>
                </div>
            </section>

            {/* ==============================
                KOLEKSI BROSUR FAKULTAS
            ============================== */}

            <section
                id="daftar-brosur"
                className="page-shell mt-20 pb-20 md:pb-28"
            >
                {/* Heading */}
                <div className="mb-10 flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
                    <div>
                        <span className="eyebrow text-[var(--amber)] md:text-xl">
                            Koleksi Brosur
                        </span>

                        <h2 className="mt-3 max-w-2xl text-3xl font-[var(--font-display)] text-[var(--ink)] md:text-4xl">
                            Kenali Fakultas dan Program Studi Kami
                        </h2>

                        <p className="mt-4 max-w-2xl leading-8 text-muted-foreground md:text-xl">
                            Temukan informasi lengkap mengenai setiap fakultas
                            Universitas Cendekia Abditama melalui brosur resmi
                            yang dapat dibaca dan diunduh.
                        </p>
                    </div>

                    <span className="text-sm text-muted-foreground">
                        {brosur.length} Fakultas
                    </span>
                </div>

                {/* Grid Brosur */}
                <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
                    {brosur.map((item, index) => (
                        <motion.article
                            key={item.id}
                            initial={{
                                opacity: 0,
                                y: 25,
                            }}
                            whileInView={{
                                opacity: 1,
                                y: 0,
                            }}
                            viewport={{
                                once: true,
                                amount: 0.15,
                            }}
                            transition={{
                                duration: 0.5,
                                delay: index * 0.1,
                            }}
                            className="group overflow-hidden rounded-2xl border border-border bg-card shadow-sm transition-all duration-300 hover:-translate-y-2 hover:shadow-xl"
                        >
                            <div className="relative overflow-hidden bg-neutral-100">
                                <img
                                    src={`/storage/${item.gambar}`}
                                    alt={`item ${item.nm_brosur}`}
                                    loading="lazy"
                                    className="aspect-[3/4] w-full object-contain transition-transform duration-500 group-hover:scale-[1.03]"
                                />

                                <div className="absolute top-3 left-3">
                                    <span className="rounded-full bg-[var(--forest)] px-3 py-1.5 text-xs font-bold tracking-wide text-white shadow-lg">
                                        {item.singkatan}
                                    </span>
                                </div>
                            </div>

                            {/* Informasi item */}
                            <div className="p-5">
                                <h3 className="text-lg leading-snug font-semibold text-[var(--ink)]">
                                    {item.nm_brosur}
                                </h3>

                                {/* Format File */}
                                <div className="mt-4 flex items-center gap-2 border-t border-border pt-4 text-xs text-muted-foreground">
                                    <FileText size={16} />

                                    <span className="md:text-lg">
                                        Dokumen PDF
                                    </span>

                                    <span className="ml-auto md:text-lg">
                                        Brosur Resmi
                                    </span>
                                </div>

                                {/* Tombol Buka PDF */}
                                <a
                                    href={item.file}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="mt-5 flex w-full items-center justify-center gap-2 rounded-full bg-[var(--forest)] px-5 py-3 text-sm font-semibold text-white transition-all duration-300 hover:-translate-y-0.5 hover:bg-[var(--ink)] hover:shadow-lg md:text-lg"
                                >
                                    <ArrowDownToLine size={17} />
                                    Lihat / Unduh Brosur
                                    <ArrowUpRight size={15} />
                                </a>
                            </div>
                        </motion.article>
                    ))}
                </div>
            </section>

            {/* CTA */}
            <section className="page-shell pb-20">
                <div className="relative overflow-hidden rounded-[2rem] bg-[var(--ink)] px-7 py-12 text-white md:px-14 md:py-16">
                    <div className="absolute -top-20 -right-16 h-64 w-64 rounded-full border border-white/10" />

                    <div className="relative max-w-2xl">
                        <span className="eyebrow text-[var(--gold)] md:text-xl">
                            Butuh Informasi Lebih Lanjut?
                        </span>
                        <h2 className="mt-4 text-3xl leading-tight font-[var(--font-display)] md:text-4xl">
                            Masih ada yang ingin Anda tanyakan?
                        </h2>
                        <p className="mt-4 leading-8 text-white/65 md:text-lg">
                            Tim penerimaan mahasiswa baru siap membantu menjawab
                            pertanyaan Anda seputar perkuliahan dan proses
                            pendaftaran.
                        </p>
                        <a
                            href="/kontak"
                            className="mt-7 inline-flex items-center gap-2 rounded-full bg-[var(--gold)] px-6 py-3 font-semibold text-[var(--ink)] transition hover:-translate-y-1 md:text-xl"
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
