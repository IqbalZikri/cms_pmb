import { SharedData } from '@/pages/interface/siteData';
import { Icon } from '@/pages/public/beranda';
import { usePage } from '@inertiajs/react';
import { motion } from 'motion/react';
import { useState } from 'react';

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

export default function JadwalPendaftaran() {
    const { periodeAkademik } = usePage<SharedData>().props;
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
                                {periodeAkademik?.periode_akademik && (
                                    <span className="mr-2 rounded-full bg-[#ffb652] px-3 py-1 text-sm text-[#3b1d00]">
                                        {periodeAkademik.periode_akademik}
                                    </span>
                                )}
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
