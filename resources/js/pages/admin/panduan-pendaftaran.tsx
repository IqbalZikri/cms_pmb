import { Head, router, useForm } from '@inertiajs/react';
import { ExternalLink, FileText, Trash2, Upload } from 'lucide-react';

interface Panduan {
    id: number;
    url: string;
    nama_file: string;
    updated_at: string;
}

export default function PanduanPendaftaranIndex({
    panduan,
}: {
    panduan: Panduan | null;
}) {
    const form = useForm<{ file: File | null }>({ file: null });

    const submit = (e: React.FormEvent) => {
        e.preventDefault();
        form.post('/admin/panduan-pendaftaran', {
            forceFormData: true,
            preserveScroll: true,
            onSuccess: () => form.reset(),
        });
    };

    const hapus = () => {
        if (confirm('Hapus file panduan pendaftaran?')) {
            router.delete('/admin/panduan-pendaftaran', {
                preserveScroll: true,
            });
        }
    };

    return (
        <>
            <Head title="Panduan Pendaftaran" />
            <div className="space-y-8 p-6">
                <h1 className="text-2xl font-bold">Panduan Pendaftaran</h1>

                {/* FILE SAAT INI */}
                <div className="rounded-xl border p-5">
                    <h2 className="font-semibold">File saat ini</h2>

                    {panduan ? (
                        <div className="mt-4 flex flex-wrap items-center justify-between gap-4">
                            <div className="flex items-center gap-3">
                                <FileText className="h-8 w-8 text-red-600" />
                                <div>
                                    <p className="text-sm font-medium break-all">
                                        {panduan.nama_file}
                                    </p>
                                    <p className="text-xs text-muted-foreground">
                                        Diperbarui {panduan.updated_at}
                                    </p>
                                </div>
                            </div>
                            <div className="flex gap-3">
                                <a
                                    href={panduan.url}
                                    target="_blank"
                                    rel="noreferrer"
                                    className="inline-flex items-center gap-1.5 rounded-md border px-3 py-2 text-sm"
                                >
                                    <ExternalLink size={15} /> Lihat
                                </a>
                                <button
                                    type="button"
                                    onClick={hapus}
                                    className="inline-flex items-center gap-1.5 rounded-md border border-red-200 px-3 py-2 text-sm text-red-600"
                                >
                                    <Trash2 size={15} /> Hapus
                                </button>
                            </div>
                        </div>
                    ) : (
                        <p className="mt-3 text-sm text-muted-foreground">
                            Belum ada file yang diunggah.
                        </p>
                    )}
                </div>

                {/* FORM UPLOAD */}
                <form
                    onSubmit={submit}
                    className="space-y-4 rounded-xl border p-5"
                >
                    <h2 className="font-semibold">
                        {panduan ? 'Ganti file panduan' : 'Unggah file panduan'}
                    </h2>

                    <div>
                        <input
                            type="file"
                            accept="application/pdf"
                            onChange={(e) =>
                                form.setData(
                                    'file',
                                    e.target.files?.[0] ?? null,
                                )
                            }
                            className="block w-full text-sm file:mr-4 file:rounded-md file:border-0 file:bg-black file:px-4 file:py-2 file:text-sm file:font-semibold file:text-white"
                        />
                        <p className="mt-2 text-xs text-muted-foreground">
                            Format PDF, maksimal 10 MB.
                        </p>
                        {form.errors.file && (
                            <p className="mt-1 text-xs text-red-600">
                                {form.errors.file}
                            </p>
                        )}
                    </div>

                    {form.progress && (
                        <div className="h-2 overflow-hidden rounded-full bg-muted">
                            <div
                                className="h-full bg-black"
                                style={{
                                    width: `${form.progress.percentage}%`,
                                }}
                            />
                        </div>
                    )}

                    <button
                        type="submit"
                        disabled={!form.data.file || form.processing}
                        className="inline-flex items-center gap-2 rounded-md bg-black px-4 py-2 text-sm font-semibold text-white disabled:opacity-50"
                    >
                        <Upload size={16} />
                        {form.processing ? 'Mengunggah...' : 'Simpan'}
                    </button>
                </form>
            </div>
        </>
    );
}
