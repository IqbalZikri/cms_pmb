import { Link } from '@inertiajs/react';
import {
    ArrowDown,
    ArrowUpRight,
    BadgeCheck,
    Check,
    CheckCircle2,
    ClipboardList,
    CreditCard,
    Download,
    ExternalLink,
    FileText,
    GraduationCap,
    Headphones,
    ShieldCheck,
    Upload,
    UserRoundPlus,
} from 'lucide-react';
import { motion, MotionConfig } from 'motion/react';

interface PanduanFile {
    url: string;
}

interface Props {
    panduan: PanduanFile | null;
}

/* Ringkasan tahapan untuk kartu visual di hero */
const tahapan = [
    { nomor: '01', judul: 'Buat Akun Pendaftaran', icon: UserRoundPlus },
    { nomor: '02', judul: 'Lengkapi Data Diri', icon: ClipboardList },
    { nomor: '03', judul: 'Pilih Program Studi', icon: GraduationCap },
    { nomor: '04', judul: 'Lakukan Pembayaran', icon: CreditCard },
    { nomor: '05', judul: 'Unggah Dokumen', icon: Upload },
    { nomor: '06', judul: 'Verifikasi dan Seleksi', icon: ShieldCheck },
    { nomor: '07', judul: 'Daftar Ulang', icon: BadgeCheck },
];

export default function PanduanPendaftaran({ panduan }: Props) {
    return (
        <MotionConfig reducedMotion="user">
            <main className="overflow-hidden bg-background text-foreground">
                {/* HERO */}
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

                    <div className="absolute -top-40 -right-32 -z-10 h-[550px] w-[550px] rounded-full border border-white/10" />
                    <div className="absolute -top-24 -right-16 -z-10 h-[420px] w-[420px] rounded-full border border-white/10" />

                    <div className="page-shell grid min-h-[550px] items-center gap-14 py-24 lg:grid-cols-[1.1fr_0.9fr]">
                        <motion.div
                            initial={{ opacity: 0, y: 25 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ duration: 0.7 }}
                        >
                            <div className="mb-7 flex items-center gap-3">
                                <span className="h-px w-10 bg-[var(--gold)]" />
                                <span className="eyebrow text-[var(--gold)]">
                                    Panduan Penerimaan Mahasiswa Baru
                                </span>
                            </div>

                            <h1 className="max-w-3xl text-5xl leading-[1.12] font-[var(--font-display)] tracking-tight sm:text-6xl lg:text-7xl">
                                Satu Langkah
                                <span className="block text-[var(--gold)] italic">
                                    Menuju Masa Depan.
                                </span>
                            </h1>

                            <p className="mt-8 max-w-xl text-base leading-8 text-white/70 sm:text-lg">
                                Bingung harus mulai dari mana? Ikuti panduan
                                pendaftaran berikut untuk memahami setiap
                                tahapan menjadi bagian dari keluarga besar
                                kampus kami.
                            </p>

                            <div className="mt-10 flex flex-wrap gap-4">
                                <Link
                                    href="/pmb/daftar"
                                    className="group inline-flex items-center gap-3 rounded-full bg-[var(--gold)] px-7 py-4 text-sm font-bold text-[var(--forest)] transition hover:bg-white"
                                >
                                    Mulai Pendaftaran
                                    <ArrowUpRight
                                        size={18}
                                        className="transition-transform group-hover:translate-x-1"
                                    />
                                </Link>

                                <a
                                    href="#alur-pendaftaran"
                                    className="inline-flex items-center gap-3 rounded-full border border-white/25 px-7 py-4 text-sm font-semibold text-white transition hover:bg-white/10"
                                >
                                    Lihat Panduan
                                    <ArrowDown size={17} />
                                </a>
                            </div>
                        </motion.div>

                        {/* HERO VISUAL */}
                        <motion.div
                            initial={{ opacity: 0, scale: 0.94 }}
                            animate={{ opacity: 1, scale: 1 }}
                            transition={{ duration: 0.8, delay: 0.15 }}
                            className="relative mx-auto w-full max-w-md"
                        >
                            <div className="rounded-3xl border border-white/15 bg-white/5 p-6 backdrop-blur-sm">
                                <div className="flex items-center justify-between">
                                    <div>
                                        <p className="text-xs tracking-[0.2em] text-white/50 uppercase">
                                            Admission Guide
                                        </p>
                                        <h2 className="mt-2 text-3xl font-[var(--font-display)]">
                                            Your Journey
                                        </h2>
                                    </div>
                                    <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-[var(--gold)] text-[var(--forest)]">
                                        <GraduationCap size={27} />
                                    </div>
                                </div>

                                <div className="my-9 space-y-5">
                                    {tahapan.slice(0, 4).map((item, index) => {
                                        const Icon = item.icon;

                                        return (
                                            <div
                                                key={item.nomor}
                                                className="flex items-center gap-4"
                                            >
                                                <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-white/15 bg-white/10 text-[var(--gold)]">
                                                    <Icon size={20} />
                                                </div>
                                                <div className="min-w-0 flex-1">
                                                    <p className="text-sm font-semibold">
                                                        {item.judul}
                                                    </p>
                                                    <p className="mt-1 text-xs text-white/45">
                                                        Tahap {item.nomor}
                                                    </p>
                                                </div>
                                                {index === 0 && (
                                                    <CheckCircle2
                                                        size={19}
                                                        className="text-[var(--gold)]"
                                                    />
                                                )}
                                            </div>
                                        );
                                    })}
                                </div>

                                <div className="rounded-2xl bg-white/10 p-5">
                                    <div className="flex items-center justify-between text-xs text-white/60">
                                        <span>Proses Pendaftaran</span>
                                        <span>{tahapan.length} Tahapan</span>
                                    </div>
                                    <div className="mt-3 h-1.5 overflow-hidden rounded-full bg-white/15">
                                        <div className="h-full w-full rounded-full bg-[var(--gold)]" />
                                    </div>
                                    <p className="mt-3 text-xs text-white/50">
                                        Ikuti setiap langkah sesuai petunjuk
                                        yang tersedia.
                                    </p>
                                </div>
                            </div>

                            <div className="absolute -bottom-5 -left-5 hidden items-center gap-3 rounded-2xl bg-card p-4 text-foreground shadow-xl sm:flex">
                                <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-[var(--gold)]/20 text-[var(--forest)]">
                                    <Check size={22} />
                                </div>
                                <div>
                                    <p className="text-sm font-bold">
                                        Lebih Mudah
                                    </p>
                                    <p className="text-xs text-muted-foreground">
                                        Panduan langkah demi langkah
                                    </p>
                                </div>
                            </div>
                        </motion.div>
                    </div>
                </section>

                {/* INTRO */}
                <section className="section-pad">
                    <div className="page-shell grid gap-10 lg:grid-cols-[0.8fr_1.2fr] lg:items-end">
                        <div>
                            <span className="eyebrow text-[var(--forest)] md:text-xl">
                                Selamat Datang Calon Mahasiswa
                            </span>
                            <h2 className="mt-5 text-4xl leading-tight font-[var(--font-display)] sm:text-5xl">
                                Perjalanan pendidikanmu dimulai dari sini.
                            </h2>
                        </div>

                        <div className="lg:pb-2 lg:pl-12">
                            <p className="leading-8 text-muted-foreground md:text-xl">
                                Proses pendaftaran dirancang agar calon
                                mahasiswa dapat memahami setiap tahapan dengan
                                mudah. Mulai dari membuat akun, melengkapi data,
                                hingga menyelesaikan registrasi sebagai
                                mahasiswa baru.
                            </p>
                            <div className="mt-7 flex items-center gap-3 text-sm font-semibold text-[var(--forest)] md:text-lg">
                                <span className="h-px w-10 bg-[var(--gold)]" />
                                Persiapkan dirimu untuk langkah berikutnya
                            </div>
                        </div>
                    </div>
                </section>

                {/* PANDUAN PENDAFTARAN (FILE DARI ADMIN) */}
                <section
                    id="alur-pendaftaran"
                    className="scroll-mt-24 bg-[var(--surface)] section-pad"
                >
                    <div className="page-shell">
                        <div className="mb-12 max-w-2xl">
                            <span className="eyebrow text-[var(--forest)] md:text-xl">
                                Registration Guide
                            </span>
                            <h2 className="mt-4 text-4xl font-[var(--font-display)] sm:text-5xl">
                                Panduan pendaftaran mahasiswa baru.
                            </h2>
                            <p className="mt-5 leading-7 text-muted-foreground md:text-xl">
                                Pelajari alur pendaftaran dari awal hingga
                                daftar ulang melalui dokumen panduan resmi
                                berikut.
                            </p>
                        </div>

                        {panduan ? (
                            <div className="overflow-hidden rounded-3xl border border-border bg-card">
                                {/* Bilah aksi */}
                                <div className="flex flex-wrap items-center justify-between gap-4 border-b border-border p-5 sm:px-8">
                                    <div className="flex items-center gap-3">
                                        <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-[var(--gold)]/20 text-[var(--forest)]">
                                            <FileText size={24} />
                                        </div>
                                        <div>
                                            <p className="font-bold md:text-xl">
                                                Panduan Pendaftaran
                                            </p>
                                            <p className="text-xs text-muted-foreground md:text-base">
                                                Dokumen PDF
                                            </p>
                                        </div>
                                    </div>

                                    <div className="flex flex-wrap gap-3">
                                        <a
                                            href={panduan.url}
                                            target="_blank"
                                            rel="noreferrer"
                                            className="inline-flex items-center gap-2 rounded-full border border-border px-5 py-3 text-sm font-semibold transition hover:bg-[var(--surface)] md:text-lg"
                                        >
                                            <ExternalLink size={18} />
                                            Buka
                                        </a>
                                        <a
                                            href={panduan.url}
                                            download
                                            className="inline-flex items-center gap-2 rounded-full bg-[var(--forest)] px-5 py-3 text-sm font-bold text-white transition hover:bg-[var(--ink)] md:text-lg"
                                        >
                                            <Download size={18} />
                                            Unduh Panduan
                                        </a>
                                    </div>
                                </div>

                                {/* Pratinjau: hanya desktop. Di HP pakai tombol Buka / Unduh */}
                                <iframe
                                    src={`${panduan.url}#toolbar=0&view=FitH`}
                                    title="Pratinjau Panduan Pendaftaran"
                                    className="hidden h-[80vh] w-full md:block"
                                />
                            </div>
                        ) : (
                            <div className="flex flex-col items-center rounded-3xl border border-dashed border-border bg-card px-6 py-16 text-center">
                                <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-[var(--gold)]/20 text-[var(--forest)]">
                                    <ClipboardList size={27} />
                                </div>
                                <h3 className="mt-6 text-xl font-bold md:text-2xl">
                                    Panduan pendaftaran belum tersedia
                                </h3>
                                <p className="mt-3 max-w-md text-sm leading-7 text-muted-foreground md:text-xl">
                                    File panduan akan ditampilkan setelah resmi
                                    diunggah oleh panitia PMB.
                                </p>
                            </div>
                        )}
                    </div>
                </section>

                {/* CTA */}
                <section className="py-20">
                    <div className="page-shell">
                        <div className="relative overflow-hidden rounded-3xl bg-[var(--forest)] px-7 py-14 text-white sm:px-14 sm:py-16">
                            <div className="absolute -top-32 -right-20 h-80 w-80 rounded-full border border-white/10" />
                            <div className="absolute -top-20 -right-8 h-56 w-56 rounded-full border border-white/10" />

                            <div className="relative z-10 flex flex-col justify-between gap-10 lg:flex-row lg:items-center">
                                <div className="max-w-2xl">
                                    <span className="eyebrow text-[var(--gold)] md:text-xl">
                                        Your Future Starts Here
                                    </span>
                                    <h2 className="mt-5 text-4xl leading-tight font-[var(--font-display)] sm:text-5xl">
                                        Sudah siap menjadi mahasiswa baru?
                                    </h2>
                                    <p className="mt-5 leading-8 text-white/65 md:text-xl">
                                        Jangan tunda kesempatanmu. Mulai proses
                                        pendaftaran dan wujudkan rencana
                                        pendidikanmu sekarang.
                                    </p>
                                </div>

                                <div className="flex shrink-0 flex-col gap-3 sm:flex-row lg:flex-col">
                                    <Link
                                        href="https://uca.ecampuz.com/eadmisi/"
                                        className="inline-flex items-center justify-center gap-3 rounded-full bg-[var(--gold)] px-7 py-4 text-sm font-bold text-[var(--forest)] transition hover:bg-white md:text-xl"
                                    >
                                        Daftar Sekarang
                                        <ArrowUpRight size={24} />
                                    </Link>
                                    <Link
                                        href="/kontak"
                                        className="inline-flex items-center justify-center gap-3 rounded-full border border-white/25 px-7 py-4 text-sm font-semibold text-white transition hover:bg-white/10 md:text-xl"
                                    >
                                        <Headphones size={24} />
                                        Hubungi Kami
                                    </Link>
                                </div>
                            </div>
                        </div>
                    </div>
                </section>
            </main>
        </MotionConfig>
    );
}