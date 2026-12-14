import { ArrowDown, ArrowUp, Plus, Trash2 } from 'lucide-react';

interface ListInputProps {
    label: string;
    hint?: string;
    values: string[];
    onChange: (values: string[]) => void;
    error?: string;
    numbered?: boolean;
}

/**
 * Input untuk daftar poin (satu baris = satu poin).
 * Dipakai untuk persyaratan, seleksi, ketentuan umum, dst.
 */
export default function ListInput({
    label,
    hint,
    values,
    onChange,
    error,
    numbered = false,
}: ListInputProps) {
    const ubah = (index: number, nilai: string) =>
        onChange(values.map((item, i) => (i === index ? nilai : item)));

    const hapus = (index: number) =>
        onChange(values.filter((_, i) => i !== index));

    const pindah = (index: number, arah: -1 | 1) => {
        const tujuan = index + arah;
        if (tujuan < 0 || tujuan >= values.length) return;

        const salinan = [...values];
        [salinan[index], salinan[tujuan]] = [salinan[tujuan], salinan[index]];
        onChange(salinan);
    };

    return (
        <div>
            <label className="mb-1 block text-sm font-medium">{label}</label>
            {hint && (
                <p className="mb-2 text-xs text-muted-foreground">{hint}</p>
            )}

            <div className="space-y-2">
                {values.map((nilai, index) => (
                    <div key={index} className="flex items-start gap-2">
                        {numbered && (
                            <span className="mt-2 flex size-6 shrink-0 items-center justify-center rounded-full bg-muted text-xs font-semibold">
                                {index + 1}
                            </span>
                        )}

                        <textarea
                            rows={2}
                            value={nilai}
                            onChange={(e) => ubah(index, e.target.value)}
                            className="min-w-0 flex-1 rounded-md border px-3 py-2 text-sm"
                        />

                        <div className="flex shrink-0 flex-col gap-1 sm:flex-row">
                            <button
                                type="button"
                                onClick={() => pindah(index, -1)}
                                disabled={index === 0}
                                aria-label="Naikkan"
                                className="rounded-md border p-2 disabled:opacity-30"
                            >
                                <ArrowUp size={14} />
                            </button>
                            <button
                                type="button"
                                onClick={() => pindah(index, 1)}
                                disabled={index === values.length - 1}
                                aria-label="Turunkan"
                                className="rounded-md border p-2 disabled:opacity-30"
                            >
                                <ArrowDown size={14} />
                            </button>
                            <button
                                type="button"
                                onClick={() => hapus(index)}
                                aria-label="Hapus poin"
                                className="rounded-md border border-red-200 p-2 text-red-600"
                            >
                                <Trash2 size={14} />
                            </button>
                        </div>
                    </div>
                ))}
            </div>

            <button
                type="button"
                onClick={() => onChange([...values, ''])}
                className="mt-2 inline-flex items-center gap-1.5 rounded-md border px-3 py-1.5 text-sm"
            >
                <Plus size={14} />
                Tambah poin
            </button>

            {error && <p className="mt-1 text-xs text-red-600">{error}</p>}
        </div>
    );
}
