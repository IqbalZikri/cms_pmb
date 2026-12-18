import { AnimatePresence, motion } from 'motion/react';
import { X } from 'lucide-react';
import { useCallback, useEffect, useState } from 'react';

interface Props {
    aktif?: string | null;
    gambar?: string | null;
    judul?: string | null;
    link?: string | null;
}

const STORAGE_KEY = 'popup-promo-disembunyikan';
// tanggal lokal format YYYY-MM-DD
const hariIni = () => new Date().toLocaleDateString('en-CA');

export default function PopupPromo({ aktif, gambar, judul, link }: Props) {
    const [open, setOpen] = useState(false);
    const [sembunyikan, setSembunyikan] = useState(false);
    const tersedia = aktif === '1' && !!gambar;

    // Muncul sebentar setelah halaman terbuka, kecuali sudah disembunyikan hari ini
    useEffect(() => {
        if (!tersedia) return;
        try {
            if (localStorage.getItem(STORAGE_KEY) === `${gambar}|${hariIni()}`)
                return;
        } catch {
            /* localStorage bisa diblokir, abaikan */
        }
        const t = setTimeout(() => setOpen(true), 800);
        return () => clearTimeout(t);
    }, [tersedia, gambar]);

    const tutup = useCallback(() => {
        setOpen(false);
        if (sembunyikan) {
            try {
                localStorage.setItem(STORAGE_KEY, `${gambar}|${hariIni()}`);
            } catch {
                /* abaikan */
            }
        }
    }, [sembunyikan, gambar]);

    // Tutup dengan Esc dan kunci scroll halaman saat popup terbuka
    useEffect(() => {
        if (!open) return;
        const onKey = (e: KeyboardEvent) => e.key === 'Escape' && tutup();
        window.addEventListener('keydown', onKey);
        const overflowAwal = document.body.style.overflow;
        document.body.style.overflow = 'hidden';
        return () => {
            window.removeEventListener('keydown', onKey);
            document.body.style.overflow = overflowAwal;
        };
    }, [open, tutup]);

    if (!tersedia) return null;

    const gambarEl = (
        <img
            src={gambar!}
            alt={judul || 'Pengumuman'}
            draggable={false}
            className="max-h-[75dvh] w-auto max-w-full rounded-2xl object-contain"
        />
    );

    return (
        <AnimatePresence>
            {open && (
                <motion.div
                    className="fixed inset-0 z-[100] flex items-center justify-center bg-black/60 p-4"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    onClick={tutup}
                >
                    <motion.div
                        role="dialog"
                        aria-modal="true"
                        aria-label={judul || 'Pengumuman'}
                        initial={{ opacity: 0, scale: 0.9, y: 20 }}
                        animate={{ opacity: 1, scale: 1, y: 0 }}
                        exit={{ opacity: 0, scale: 0.95, y: 10 }}
                        transition={{ duration: 0.3 }}
                        onClick={(e) => e.stopPropagation()}
                        className="relative flex max-w-3xl flex-col items-center gap-3"
                    >
                        <button
                            type="button"
                            onClick={tutup}
                            aria-label="Tutup popup"
                            className="absolute -top-3 -right-3 z-10 grid h-10 w-10 place-items-center rounded-full bg-[#c96517] text-white shadow-lg transition hover:scale-110 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
                        >
                            <X className="h-5 w-5" />
                        </button>

                        {link ? (
                            <a href={link} target="_blank" rel="noreferrer">
                                {gambarEl}
                            </a>
                        ) : (
                            gambarEl
                        )}

                        {/* <label className="flex cursor-pointer items-center gap-2 rounded-full bg-white/90 px-4 py-2 text-sm font-medium text-neutral-800">
                            <input
                                type="checkbox"
                                checked={sembunyikan}
                                onChange={(e) =>
                                    setSembunyikan(e.target.checked)
                                }
                                className="h-4 w-4"
                            />
                            Jangan tampilkan lagi hari ini
                        </label> */}
                    </motion.div>
                </motion.div>
            )}
        </AnimatePresence>
    );
}
