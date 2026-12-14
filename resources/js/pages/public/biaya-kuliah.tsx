import { useState } from 'react';
import { Link } from '@inertiajs/react';
import {
    ArrowRight,
    ArrowUpRight,
    Banknote,
    BookOpen,
    CalendarDays,
    CheckCircle2,
    ChevronDown,
    CircleHelp,
    CreditCard,
    FileText,
    GraduationCap,
    HandCoins,
    MessageCircle,
    ReceiptText,
    Wallet,
} from 'lucide-react';
import { AnimatePresence, motion, MotionConfig } from 'motion/react';
import kontak from '@/routes/kontak';
import { biayaPendaftaran, dpp, komponenBiaya } from '@/types/biaya-kuliah';
import { capitalizeFirst, formatAngka } from '@/lib/utils';

const metodePembayaran = [
    {
        number: '01',
        title: 'Pembayaran Transfer',
        description:
            'Pembayaran dapat dilakukan melalui transfer ke rekening resmi institusi sesuai instruksi dari bagian PMB.',
        icon: CreditCard,
    },
    {
        number: '02',
        title: 'Pembayaran Langsung',
        description:
            'Calon mahasiswa dapat melakukan pembayaran secara langsung melalui bagian administrasi kampus.',
        icon: Wallet,
    },
    {
        number: '03',
        title: 'Konfirmasi Pembayaran',
        description:
            'Simpan bukti pembayaran dan lakukan konfirmasi sesuai prosedur yang diberikan oleh petugas PMB.',
        icon: CheckCircle2,
    },
];

const faqs = [
    {
        question: 'Apakah biaya kuliah setiap program studi sama?',
        answer: 'Biaya pendidikan dapat berbeda berdasarkan program studi dan ketentuan institusi. Silakan hubungi bagian PMB untuk mendapatkan rincian biaya yang sesuai dengan program studi pilihanmu.',
    },
    {
        question: 'Apakah biaya kuliah dapat dibayarkan secara bertahap?',
        answer: 'Informasi mengenai pilihan pembayaran bertahap atau cicilan perlu dikonfirmasi kepada bagian PMB sesuai kebijakan pembayaran yang berlaku.',
    },
    {
        question: 'Apakah ada biaya tambahan selama perkuliahan?',
        answer: 'Beberapa kegiatan akademik atau praktikum mungkin memiliki komponen biaya tersendiri. Pastikan meminta rincian biaya secara lengkap sebelum melakukan pendaftaran.',
    },
    {
        question: 'Bagaimana cara mendapatkan informasi biaya terbaru?',
        answer: 'Kamu dapat menghubungi bagian penerimaan mahasiswa baru melalui kontak resmi kampus untuk mendapatkan informasi biaya pendidikan terbaru.',
    },
    {
        question: 'Apakah tersedia program beasiswa?',
        answer: 'Informasi mengenai program beasiswa dan persyaratannya dapat ditanyakan langsung kepada bagian PMB atau pihak kampus.',
    },
];

const reveal = {
    hidden: {
        opacity: 0,
        y: 28,
    },
    visible: {
        opacity: 1,
        y: 0,
    },
};

interface Props {
    komponenBiaya: komponenBiaya[];
    biayaPendaftaran: biayaPendaftaran[];
    dpp: dpp[];
}

export default function BiayaKuliah({
    komponenBiaya,
    biayaPendaftaran,
    dpp,
}: Props) {
    const [openFaq, setOpenFaq] = useState<number | null>(0);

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

                    {/* Overlay */}
                    <motion.div
                        className="absolute inset-0 -z-10 bg-black/75"
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        transition={{ duration: 1.2 }}
                    />

                    {/* Decorative light */}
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
                    <div className="absolute inset-0 -z-10 bg-heritage-pattern opacity-20" />

                    <div className="absolute -top-40 -right-40 -z-10 h-[30rem] w-[30rem] rounded-full bg-[var(--gold)]/10 blur-3xl" />

                    <div className="absolute -bottom-40 -left-40 -z-10 h-[25rem] w-[25rem] rounded-full bg-white/5 blur-3xl" />

                    <div className="page-shell section-pad">
                        <div className="grid items-center gap-14 lg:grid-cols-[1.1fr_0.9fr]">
                            <motion.div
                                initial="hidden"
                                animate="visible"
                                variants={reveal}
                                transition={{ duration: 0.7 }}
                            >
                                <div className="inline-flex items-center gap-3 rounded-full border border-white/20 bg-white/10 px-4 py-2">
                                    <span className="h-2 w-2 rounded-full bg-[var(--gold)]" />
                                    <span className="text-xs font-semibold tracking-[0.16em] text-white/80 uppercase md:text-xl">
                                        Informasi Pendidikan
                                    </span>
                                </div>

                                <h1 className="mt-8 max-w-2xl text-4xl leading-[1.12] font-[var(--font-display)] font-semibold sm:text-5xl lg:text-6xl">
                                    Investasi Pendidikan untuk{' '}
                                    <span className="text-[var(--gold)]">
                                        Masa Depan
                                    </span>{' '}
                                    yang Lebih Baik.
                                </h1>

                                <p className="mt-7 max-w-xl text-base leading-8 text-white/70 sm:text-lg md:text-3xl">
                                    Dapatkan informasi mengenai biaya
                                    pendidikan, komponen pembiayaan, dan metode
                                    pembayaran untuk mempersiapkan perjalanan
                                    akademikmu.
                                </p>

                                <div className="mt-9 flex flex-wrap gap-4">
                                    <a
                                        href="#rincian-biaya"
                                        className="inline-flex items-center gap-3 rounded-md bg-[var(--gold)] px-6 py-3.5 text-sm font-bold text-[var(--forest)] transition hover:bg-white md:text-xl"
                                    >
                                        Lihat Informasi Biaya
                                        <ArrowRight size={28} />
                                    </a>

                                    <a
                                        href="#konsultasi"
                                        className="inline-flex items-center gap-3 rounded-md border border-white/30 px-6 py-3.5 text-sm font-semibold text-white transition hover:bg-white/10 md:text-xl"
                                    >
                                        Hubungi Admin PMB
                                        <MessageCircle size={28} />
                                    </a>
                                </div>
                            </motion.div>

                            {/* HERO VISUAL */}
                            <motion.div
                                initial={{ opacity: 0, scale: 0.9 }}
                                animate={{ opacity: 1, scale: 1 }}
                                transition={{
                                    duration: 0.8,
                                    delay: 0.2,
                                }}
                                className="relative mx-auto w-full max-w-md"
                            >
                                <div className="absolute inset-0 rotate-6 rounded-[2rem] border border-[var(--gold)]/30" />

                                <div className="relative overflow-hidden rounded-[2rem] border border-white/15 bg-white/[0.06] p-8 backdrop-blur-sm sm:p-10">
                                    <div className="absolute -top-16 -right-16 h-48 w-48 rounded-full border border-[var(--gold)]/20" />

                                    <div className="relative">
                                        <div className="flex h-16 w-16 items-center justify-center rounded-2xl bg-[var(--gold)] text-[var(--forest)]">
                                            <Banknote size={34} />
                                        </div>

                                        <p className="mt-8 text-xs font-semibold tracking-[0.2em] text-white/50 uppercase md:text-xl">
                                            Plan Your Education
                                        </p>

                                        <h2 className="mt-3 text-4xl leading-tight font-[var(--font-display)] font-semibold">
                                            Pendidikan
                                            <br />
                                            adalah Investasi.
                                        </h2>

                                        <p className="mt-5 text-sm leading-7 text-white/65 md:text-xl">
                                            Persiapkan pendidikanmu hari ini
                                            untuk membuka lebih banyak
                                            kesempatan di masa depan.
                                        </p>

                                        <div className="mt-8 flex items-center justify-between border-t border-white/15 pt-6">
                                            <div>
                                                <p className="text-xs text-white/50 md:text-xl">
                                                    Mulai rencanakan
                                                </p>
                                                <p className="mt-1 font-semibold text-[var(--gold)] md:text-xl">
                                                    Masa Depanmu
                                                </p>
                                            </div>

                                            <div className="float-soft flex h-12 w-12 items-center justify-center rounded-full border border-[var(--gold)]/40 text-[var(--gold)]">
                                                <ArrowUpRight size={23} />
                                            </div>
                                        </div>
                                    </div>
                                </div>
                            </motion.div>
                        </div>
                    </div>
                </section>

                {/* =================================
                    KOMPONEN BIAYA
                ================================= */}
                <section className="my-10">
                    <div className="page-shell">
                        <div className="mb-10 flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
                            <div>
                                <span className="eyebrow text-[var(--forest)] md:text-xl">
                                    Komponen Pembiayaan
                                </span>

                                <h2 className="mt-4 text-3xl font-[var(--font-display)] font-semibold sm:text-4xl">
                                    Apa Saja Komponen Biayanya?
                                </h2>
                            </div>

                            <p className="max-w-md text-sm leading-7 text-muted-foreground md:text-2xl">
                                Berikut gambaran komponen pembiayaan yang perlu
                                diperhatikan calon mahasiswa.
                            </p>
                        </div>

                        <div className="flex justify-center gap-5">
                            {komponenBiaya.map((item, index) => {
                                return (
                                    <motion.article
                                        key={index + 1}
                                        initial="hidden"
                                        whileInView="visible"
                                        viewport={{ once: true }}
                                        variants={reveal}
                                        transition={{
                                            duration: 0.5,
                                            delay: index * 0.1,
                                        }}
                                        whileHover={{ y: -6 }}
                                        className="lift-card rounded-lg border border-border bg-card p-6 md:w-[2000px]"
                                    >
                                        <div className="flex items-center justify-between">
                                            <span className="text-xs font-bold tracking-[0.18em] text-muted-foreground md:text-xl">
                                                {index + 1}
                                            </span>

                                            {/* <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-[var(--forest)] text-[var(--gold)]">
                                                <Icon size={32} />
                                            </div> */}
                                        </div>

                                        <h3 className="mt-7 text-xl font-[var(--font-display)] font-semibold md:text-3xl">
                                            {item.nm_komponen}
                                        </h3>

                                        <p className="mt-3 text-sm leading-7 text-muted-foreground md:text-xl">
                                            {item.deskripsi}
                                        </p>

                                        <div className="mt-6 border-t border-border pt-4">
                                            <span className="text-xs font-semibold text-[var(--forest)] md:text-lg">
                                                <Link
                                                    viewTransition
                                                    href={kontak.public.url()}
                                                >
                                                    Informasi melalui PMB
                                                </Link>
                                            </span>
                                        </div>
                                    </motion.article>
                                );
                            })}
                        </div>
                    </div>
                </section>

                {/* =================================
                    RINCIAN BIAYA PENDAFTARAN
                ================================= */}

                <section
                    id="rincian-biaya"
                    className="scroll-mt-24 bg-[var(--surface)] section-pad"
                >
                    <div className="page-shell">
                        {/* HEADER */}
                        <motion.div
                            initial="hidden"
                            whileInView="visible"
                            viewport={{ once: true }}
                            variants={reveal}
                            transition={{ duration: 0.6 }}
                            className="mx-auto max-w-3xl text-center"
                        >
                            <h2 className="mt-5 text-3xl font-[var(--font-display)] font-semibold sm:text-4xl">
                                {/* Informasi Biaya Rincian Biaya Pendaftaran */}
                                INFORMASI RINCIAN BIAYA PENDAFTARAN
                            </h2>

                            <p className="mt-5 leading-8 text-muted-foreground md:text-xl">
                                Berikut merupakan rincian biaya pendaftaran
                                mahasiswa baru berdasarkan program studi dan
                                jalur masuk yang tersedia di Universitas
                                Cendekia Abditama.
                            </p>
                        </motion.div>

                        {/* TABEL BIAYA */}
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
                            className="mx-auto mt-12 max-w-6xl overflow-hidden rounded-lg border border-border bg-card shadow-sm"
                        >
                            {/* JUDUL TABEL */}
                            <div className="flex flex-col gap-2 bg-[var(--forest)] px-6 py-6 text-white sm:flex-row sm:items-center sm:justify-between sm:px-8">
                                <div className="flex items-center gap-4">
                                    <div className="flex size-15 shrink-0 items-center justify-center rounded-lg bg-[var(--gold)] text-[var(--forest)]">
                                        <ReceiptText size={40} />
                                    </div>

                                    <div>
                                        <h3 className="font-semibold md:text-2xl">
                                            Biaya Pendaftaran Mahasiswa Baru
                                        </h3>

                                        <p className="mt-1 text-xs text-white/60 md:text-xl">
                                            Program Sarjana, Profesi, dan
                                            Magister
                                        </p>
                                    </div>
                                </div>
                            </div>

                            {/* TABLE */}
                            <div className="overflow-x-auto">
                                {biayaPendaftaran.length > 0 ? (
                                    <table className="w-full min-w-[1000px] border-collapse text-sm">
                                        <thead>
                                            <tr className="bg-[var(--surface)] text-foreground">
                                                <th
                                                    rowSpan={2}
                                                    className="border border-border px-5 py-4 text-left font-bold md:text-lg"
                                                >
                                                    No.
                                                </th>
                                                <th
                                                    rowSpan={2}
                                                    className="border border-border px-5 py-4 text-center font-bold md:text-lg"
                                                >
                                                    Program Studi
                                                </th>

                                                <th
                                                    colSpan={6}
                                                    className="border border-border px-5 py-4 text-center font-bold md:text-lg"
                                                >
                                                    Jalur Pendaftaran
                                                </th>
                                            </tr>

                                            <tr className="bg-[var(--forest)] text-white">
                                                <th className="border border-white/10 px-4 py-4 text-center md:text-lg">
                                                    Tes
                                                </th>

                                                <th className="border border-white/10 px-4 py-4 text-center md:text-lg">
                                                    Rapor
                                                </th>

                                                <th className="border border-white/10 px-4 py-4 text-center md:text-lg">
                                                    Beasiswa*
                                                </th>

                                                <th className="border border-white/10 px-4 py-4 text-center md:text-lg">
                                                    Pindahan
                                                </th>

                                                <th className="border border-white/10 px-4 py-4 text-center md:text-lg">
                                                    RPL TK
                                                </th>

                                                <th className="border border-white/10 px-4 py-4 text-center md:text-lg">
                                                    RPL PK
                                                </th>
                                            </tr>
                                        </thead>

                                        <tbody>
                                            {biayaPendaftaran.map(
                                                (item, index) => (
                                                    <tr
                                                        key={item.id}
                                                        className={`transition-colors hover:bg-[var(--forest)]/5 ${
                                                            index % 2 === 0
                                                                ? 'bg-card'
                                                                : 'bg-[var(--surface)]/50'
                                                        }`}
                                                    >
                                                        <td className="border border-border px-5 py-4 font-semibold text-foreground md:text-lg">
                                                            {index + 1}
                                                        </td>

                                                        <td className="border border-border px-5 py-4 text-center font-semibold text-foreground md:text-lg">
                                                            {item.prodi.jenjang}{' '}
                                                            {
                                                                item.prodi
                                                                    .nm_prodi
                                                            }
                                                        </td>

                                                        <td className="border border-border px-4 py-4 text-center text-muted-foreground md:text-lg">
                                                            {formatAngka(
                                                                item.tes,
                                                            )}
                                                        </td>

                                                        <td className="border border-border px-4 py-4 text-center text-muted-foreground md:text-lg">
                                                            {formatAngka(
                                                                item.rapor,
                                                            )}
                                                        </td>

                                                        <td className="border border-border px-4 py-4 text-center text-muted-foreground md:text-lg">
                                                            {formatAngka(
                                                                item.beasiswa,
                                                            )}
                                                        </td>

                                                        <td className="border border-border px-4 py-4 text-center text-muted-foreground md:text-lg">
                                                            {formatAngka(
                                                                item.pindahan,
                                                            )}
                                                        </td>

                                                        <td className="border border-border px-4 py-4 text-center text-muted-foreground md:text-lg">
                                                            {formatAngka(
                                                                item.rpl_tk,
                                                            )}
                                                        </td>

                                                        <td className="border border-border px-4 py-4 text-center text-muted-foreground md:text-lg">
                                                            {formatAngka(
                                                                item.rpl_tk,
                                                            )}
                                                        </td>
                                                    </tr>
                                                ),
                                            )}
                                        </tbody>
                                    </table>
                                ) : (
                                    <div className="my-5 flex flex-col items-center justify-center px-6 py-10 text-center">
                                        <div className="flex size-19 items-center justify-center rounded-full bg-[var(--surface)]">
                                            <BookOpen className="size-10 text-muted-foreground/50" />
                                        </div>

                                        <h3 className="mt-4 font-semibold text-foreground md:text-xl">
                                            Data Biaya Belum Tersedia
                                        </h3>

                                        <p className="mt-2 max-w-lg text-sm leading-6 text-muted-foreground md:text-lg">
                                            Informasi biaya pendaftaran
                                            berdasarkan program studi dan jalur
                                            masuk belum tersedia. Silakan
                                            kunjungi kembali halaman ini untuk
                                            mendapatkan informasi terbaru.
                                        </p>
                                    </div>
                                )}
                            </div>
                        </motion.div>
                    </div>
                </section>

                {/* =================================
                    RINCIAN BIAYA KULIAH
                ================================= */}

                <section
                    id="rincian-biaya"
                    className="scroll-mt-24 section-pad"
                >
                    <div className="page-shell">
                        {/* HEADER */}
                        <motion.div
                            initial="hidden"
                            whileInView="visible"
                            viewport={{ once: true }}
                            variants={reveal}
                            transition={{ duration: 0.6 }}
                            className="mx-auto max-w-3xl text-center"
                        >
                            <h2 className="mt-5 text-3xl font-[var(--font-display)] font-semibold sm:text-4xl">
                                INFORMASI RINCIAN DANA PENUNJANG PENDIDIKAN
                                (DPP)
                            </h2>

                            <p className="mt-5 leading-8 text-muted-foreground md:text-xl">
                                Berikut merupakan rincian dana penunjang
                                pendidikan (DPP) berdasarkan program studi dan
                                jenis kelas yang tersedia di Universitas
                                Cendekia Abditama.
                            </p>
                        </motion.div>

                        {/* TABEL BIAYA */}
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
                            className="mx-auto mt-12 max-w-6xl overflow-hidden rounded-lg border border-border bg-card shadow-sm"
                        >
                            {/* JUDUL TABEL */}
                            <div className="flex flex-col gap-2 bg-[var(--forest)] px-6 py-6 text-white sm:flex-row sm:items-center sm:justify-between sm:px-8">
                                <div className="flex items-center gap-3">
                                    <div className="flex size-15 shrink-0 items-center justify-center rounded-lg bg-[var(--gold)] text-[var(--forest)]">
                                        <ReceiptText size={40} />
                                    </div>

                                    <div>
                                        <h3 className="font-semibold md:text-2xl">
                                            Dana Penunjang Pendidikan
                                        </h3>

                                        <p className="mt-1 text-xs text-white/60 md:text-xl">
                                            Program Sarjana, Profesi, dan
                                            Magister
                                        </p>
                                    </div>
                                </div>
                            </div>

                            {/* TABLE */}
                            <div className="overflow-x-auto">
                                {dpp.length > 0 ? (
                                    <table className="w-full min-w-[1000px] border-collapse text-sm">
                                        <thead>
                                            <tr className="bg-[var(--surface)] text-foreground">
                                                <th
                                                    rowSpan={2}
                                                    className="border border-border px-5 py-4 text-left font-bold md:text-lg"
                                                >
                                                    No.
                                                </th>
                                                <th
                                                    rowSpan={2}
                                                    className="border border-border px-5 py-4 text-center font-bold md:text-lg"
                                                >
                                                    Program Studi
                                                </th>

                                                <th
                                                    colSpan={6}
                                                    className="border border-border px-5 py-4 text-center font-bold md:text-lg"
                                                >
                                                    Dana Penunjang Pendidikan
                                                    (DPP)
                                                </th>
                                            </tr>

                                            <tr className="bg-[var(--forest)] text-white">
                                                <th className="border border-white/10 px-4 py-4 text-center md:text-lg">
                                                    Jenis Kelas
                                                </th>

                                                <th className="border border-white/10 px-4 py-4 text-center md:text-lg">
                                                    SPP / Bulan
                                                </th>

                                                <th className="border border-white/10 px-4 py-4 text-center md:text-lg">
                                                    Dana Pengembangan
                                                </th>

                                                <th className="border border-white/10 px-4 py-4 text-center md:text-lg">
                                                    Kegiatan*
                                                </th>

                                                <th className="border border-white/10 px-4 py-4 text-center md:text-lg">
                                                    Kebutuhan
                                                </th>

                                                <th className="border border-white/10 px-4 py-4 text-center md:text-lg">
                                                    Total
                                                </th>
                                            </tr>
                                        </thead>

                                        <tbody>
                                            {dpp.map((item, index) => {
                                                const total =
                                                    Number(item.spp_bulan) +
                                                    Number(
                                                        item.dana_pengembangan,
                                                    ) +
                                                    Number(item.kegiatan) +
                                                    Number(item.kebutuhan);

                                                return (
                                                    <tr
                                                        key={item.id}
                                                        className={`transition-colors hover:bg-[var(--forest)]/5 ${
                                                            index % 2 === 0
                                                                ? 'bg-card'
                                                                : 'bg-[var(--surface)]/50'
                                                        }`}
                                                    >
                                                        <td className="border border-border px-5 py-4 font-semibold text-foreground md:text-lg">
                                                            {index + 1}
                                                        </td>

                                                        <td className="border border-border px-5 py-4 text-center font-semibold text-foreground md:text-lg">
                                                            {item.prodi.jenjang}{' '}
                                                            {
                                                                item.prodi
                                                                    .nm_prodi
                                                            }
                                                        </td>

                                                        <td className="border border-border px-4 py-4 text-center text-muted-foreground md:text-lg">
                                                            {capitalizeFirst(
                                                                item.jenis_kelas,
                                                            )}
                                                        </td>

                                                        <td className="border border-border px-4 py-4 text-center text-muted-foreground md:text-lg">
                                                            {formatAngka(
                                                                item.spp_bulan,
                                                            )}
                                                        </td>

                                                        <td className="border border-border px-4 py-4 text-center text-muted-foreground md:text-lg">
                                                            {formatAngka(
                                                                item.dana_pengembangan,
                                                            )}
                                                        </td>

                                                        <td className="border border-border px-4 py-4 text-center text-muted-foreground md:text-lg">
                                                            {formatAngka(
                                                                item.kegiatan,
                                                            )}
                                                        </td>

                                                        <td className="border border-border px-4 py-4 text-center text-muted-foreground md:text-lg">
                                                            {formatAngka(
                                                                item.kebutuhan,
                                                            )}
                                                        </td>

                                                        <td className="border border-border px-4 py-4 text-center text-muted-foreground md:text-lg">
                                                            {formatAngka(total)}
                                                        </td>
                                                    </tr>
                                                );
                                            })}
                                        </tbody>
                                    </table>
                                ) : (
                                    <div className="my-5 flex flex-col items-center justify-center px-6 py-10 text-center">
                                        <div className="flex size-19 items-center justify-center rounded-full bg-[var(--surface)]">
                                            <BookOpen className="size-10 text-muted-foreground/50" />
                                        </div>

                                        <h3 className="mt-4 font-semibold text-foreground md:text-xl">
                                            Data Biaya Belum Tersedia
                                        </h3>

                                        <p className="mt-2 mb-[20px] max-w-md text-sm leading-6 text-muted-foreground md:text-lg">
                                            Informasi biaya pendaftaran
                                            berdasarkan program studi dan jalur
                                            masuk belum tersedia. Silakan
                                            kunjungi kembali halaman ini untuk
                                            mendapatkan informasi terbaru.
                                        </p>
                                    </div>
                                )}
                            </div>
                        </motion.div>
                    </div>
                </section>

                {/* =================================
                    METODE PEMBAYARAN
                ================================= */}
                <section className="bg-[var(--surface)] section-pad">
                    <div className="page-shell">
                        <div className="grid items-start gap-12 lg:grid-cols-[0.8fr_1.2fr]">
                            <motion.div
                                initial="hidden"
                                whileInView="visible"
                                viewport={{ once: true }}
                                variants={reveal}
                                transition={{ duration: 0.6 }}
                            >
                                <span className="eyebrow text-[var(--forest)] md:text-xl">
                                    Informasi Pembayaran
                                </span>

                                <h2 className="mt-5 text-3xl leading-tight font-[var(--font-display)] font-semibold sm:text-4xl">
                                    Proses Pembayaran yang Mudah dan Terarah
                                </h2>

                                <p className="mt-5 text-sm leading-8 text-muted-foreground md:text-lg">
                                    Ikuti petunjuk pembayaran resmi yang
                                    diberikan oleh bagian administrasi kampus.
                                    Pastikan seluruh transaksi dilakukan melalui
                                    kanal pembayaran yang telah dikonfirmasi.
                                </p>

                                <div className="mt-8 rounded-lg border border-[var(--gold)]/40 bg-[var(--surface)] p-5">
                                    <div className="flex items-start gap-3">
                                        <CalendarDays
                                            size={30}
                                            className="mt-0.5 shrink-0 text-[var(--forest)]"
                                        />

                                        <div>
                                            <h3 className="text-sm font-bold md:text-xl">
                                                Perhatikan Jadwal Pembayaran
                                            </h3>

                                            <p className="mt-2 text-xs leading-6 text-muted-foreground md:text-lg">
                                                Pastikan pembayaran dilakukan
                                                sesuai jadwal dan ketentuan yang
                                                diinformasikan oleh pihak
                                                kampus.
                                            </p>
                                        </div>
                                    </div>
                                </div>
                            </motion.div>

                            <div className="space-y-5">
                                {metodePembayaran.map((item, index) => {
                                    const Icon = item.icon;

                                    return (
                                        <motion.div
                                            key={item.number}
                                            initial={{
                                                opacity: 0,
                                                x: 25,
                                            }}
                                            whileInView={{
                                                opacity: 1,
                                                x: 0,
                                            }}
                                            viewport={{ once: true }}
                                            transition={{
                                                duration: 0.5,
                                                delay: index * 0.12,
                                            }}
                                            className="flex gap-5 rounded-lg border border-border bg-card p-6"
                                        >
                                            <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-[var(--forest)] text-[var(--gold)]">
                                                <Icon size={23} />
                                            </div>

                                            <div>
                                                <span className="text-xs font-bold tracking-[0.15em] text-[var(--gold)] md:text-base">
                                                    TAHAP {item.number}
                                                </span>

                                                <h3 className="mt-2 font-semibold md:text-xl">
                                                    {item.title}
                                                </h3>

                                                <p className="mt-2 text-sm leading-7 text-muted-foreground md:text-lg">
                                                    {item.description}
                                                </p>
                                            </div>
                                        </motion.div>
                                    );
                                })}
                            </div>
                        </div>
                    </div>
                </section>

                {/* =================================
                    FAQ
                ================================= */}
                <section className="section-pad">
                    <div className="page-shell">
                        <div className="mx-auto max-w-3xl">
                            <motion.div
                                initial="hidden"
                                whileInView="visible"
                                viewport={{ once: true }}
                                variants={reveal}
                                transition={{ duration: 0.6 }}
                                className="text-center"
                            >
                                <span className="eyebrow text-[var(--forest)] md:text-xl">
                                    Pusat Informasi
                                </span>

                                <h2 className="mt-5 text-3xl font-[var(--font-display)] font-semibold sm:text-4xl">
                                    Pertanyaan Seputar Biaya Kuliah
                                </h2>

                                <p className="mt-5 leading-8 text-muted-foreground md:text-lg">
                                    Beberapa informasi yang sering ditanyakan
                                    calon mahasiswa dan orang tua mengenai
                                    pembiayaan pendidikan.
                                </p>
                            </motion.div>

                            <div className="mt-12 space-y-4">
                                {faqs.map((faq, index) => {
                                    const isOpen = openFaq === index;

                                    return (
                                        <div
                                            key={faq.question}
                                            className="overflow-hidden rounded-lg border border-border bg-card"
                                        >
                                            <button
                                                type="button"
                                                onClick={() =>
                                                    setOpenFaq(
                                                        isOpen ? null : index,
                                                    )
                                                }
                                                aria-expanded={isOpen}
                                                className="flex w-full items-center justify-between gap-5 p-5 text-left sm:p-6"
                                            >
                                                <span className="text-base font-semibold md:text-lg">
                                                    {faq.question}
                                                </span>

                                                <motion.span
                                                    animate={{
                                                        rotate: isOpen
                                                            ? 180
                                                            : 0,
                                                    }}
                                                    transition={{
                                                        duration: 0.25,
                                                    }}
                                                    className="shrink-0 text-[var(--forest)]"
                                                >
                                                    <ChevronDown size={20} />
                                                </motion.span>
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
                                                            duration: 0.25,
                                                        }}
                                                        className="overflow-hidden"
                                                    >
                                                        <p className="px-5 pb-6 text-sm leading-7 text-muted-foreground sm:px-6 md:text-lg">
                                                            {faq.answer}
                                                        </p>
                                                    </motion.div>
                                                )}
                                            </AnimatePresence>
                                        </div>
                                    );
                                })}
                            </div>
                        </div>
                    </div>
                </section>

                {/* =================================
                    CTA
                ================================= */}
                <section
                    id="konsultasi"
                    className="scroll-mt-24 bg-[var(--surface)] section-pad"
                >
                    <div className="page-shell">
                        <motion.div
                            initial={{ opacity: 0, y: 25 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ duration: 0.6 }}
                            className="relative overflow-hidden rounded-xl bg-[var(--forest)] px-6 py-16 text-center text-white sm:px-12 sm:py-20"
                        >
                            <div className="absolute inset-0 bg-heritage-pattern opacity-20" />

                            <div className="absolute -top-20 -right-20 h-64 w-64 rounded-full bg-[var(--gold)]/10 blur-3xl" />

                            <div className="relative mx-auto max-w-4xl">
                                <span className="eyebrow text-[var(--gold)] md:text-lg">
                                    Butuh Informasi Lebih Lanjut?
                                </span>

                                <h2 className="mt-5 text-3xl leading-tight font-[var(--font-display)] font-semibold sm:text-5xl">
                                    Kami Siap Membantu
                                    <br />
                                    Perencanaan Pendidikanmu.
                                </h2>

                                <p className="mt-6 text-base leading-8 text-white/70 md:text-xl">
                                    Jangan ragu untuk bertanya mengenai biaya
                                    pendidikan, pilihan pembayaran, maupun
                                    informasi lainnya. Tim PMB siap membantu
                                    memberikan informasi yang kamu butuhkan.
                                </p>

                                <div className="mt-9 flex flex-wrap justify-center gap-4">
                                    <Link
                                        href="/kontak"
                                        className="inline-flex items-center gap-3 rounded-md bg-[var(--gold)] px-7 py-3.5 text-sm font-bold text-[var(--forest)] transition hover:bg-white md:text-lg"
                                    >
                                        Hubungi PMB
                                        <ArrowRight size={24} />
                                    </Link>

                                    <Link
                                        href="/pmb/daftar"
                                        className="inline-flex items-center gap-3 rounded-md border border-white/30 px-7 py-3.5 text-sm font-semibold text-white transition hover:bg-white/10 md:text-lg"
                                    >
                                        Daftar Sekarang
                                        <ArrowUpRight size={24} />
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
