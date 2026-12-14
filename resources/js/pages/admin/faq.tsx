import { Head, router, useForm } from '@inertiajs/react';
import { useState } from 'react';

interface Faq {
    id: number;
    kategori: string;
    pertanyaan: string;
    jawaban: string;
    urutan: number;
    aktif: boolean;
}

const labelKategori: Record<string, string> = {
    pendaftaran: 'Pendaftaran',
    akademik: 'Akademik',
    biaya: 'Biaya Kuliah',
    beasiswa: 'Beasiswa',
    umum: 'Informasi Umum',
};

export default function FaqIndex({
    faqs,
    kategori,
}: {
    faqs: Faq[];
    kategori: string[];
}) {
    const [editId, setEditId] = useState<number | null>(null);

    const form = useForm({
        kategori: kategori[0],
        pertanyaan: '',
        jawaban: '',
        urutan: '' as string | number,
        aktif: true,
    });

    const batal = () => {
        setEditId(null);
        form.reset();
        form.clearErrors();
    };

    const submit = (e: React.FormEvent) => {
        e.preventDefault();
        const opsi = { preserveScroll: true, onSuccess: batal };

        if (editId) form.put(`/admin/faq/${editId}`, opsi);
        else form.post('/admin/faq', opsi);
    };

    const edit = (faq: Faq) => {
        setEditId(faq.id);
        form.setData({
            kategori: faq.kategori,
            pertanyaan: faq.pertanyaan,
            jawaban: faq.jawaban,
            urutan: faq.urutan,
            aktif: faq.aktif,
        });
        window.scrollTo({ top: 0, behavior: 'smooth' });
    };

    const hapus = (faq: Faq) => {
        if (confirm(`Hapus pertanyaan "${faq.pertanyaan}"?`)) {
            router.delete(`/admin/faq/${faq.id}`, { preserveScroll: true });
        }
    };

    const toggle = (faq: Faq) =>
        router.patch(
            `/admin/faq/${faq.id}/toggle`,
            {},
            { preserveScroll: true },
        );

    return (
        <>
            <Head title="Kelola FAQ" />
            <div className="space-y-8 p-6">
                <h1 className="text-2xl font-bold">Kelola FAQ</h1>

                {/* FORM */}
                <form
                    onSubmit={submit}
                    className="space-y-4 rounded-xl border p-5"
                >
                    <h2 className="font-semibold">
                        {editId ? 'Edit FAQ' : 'Tambah FAQ'}
                    </h2>

                    <div className="grid gap-4 sm:grid-cols-[1fr_140px]">
                        <div>
                            <label className="mb-1 block text-sm font-medium">
                                Kategori
                            </label>
                            <select
                                value={form.data.kategori}
                                onChange={(e) =>
                                    form.setData('kategori', e.target.value)
                                }
                                className="w-full rounded-md border px-3 py-2 text-sm"
                            >
                                {kategori.map((k) => (
                                    <option key={k} value={k}>
                                        {labelKategori[k] ?? k}
                                    </option>
                                ))}
                            </select>
                            {form.errors.kategori && (
                                <p className="mt-1 text-xs text-red-600">
                                    {form.errors.kategori}
                                </p>
                            )}
                        </div>

                        <div>
                            <label className="mb-1 block text-sm font-medium">
                                Urutan
                            </label>
                            <input
                                type="number"
                                min={0}
                                value={form.data.urutan}
                                onChange={(e) =>
                                    form.setData('urutan', e.target.value)
                                }
                                placeholder="Otomatis"
                                className="w-full rounded-md border px-3 py-2 text-sm"
                            />
                            {form.errors.urutan && (
                                <p className="mt-1 text-xs text-red-600">
                                    {form.errors.urutan}
                                </p>
                            )}
                        </div>
                    </div>

                    <div>
                        <label className="mb-1 block text-sm font-medium">
                            Pertanyaan
                        </label>
                        <input
                            value={form.data.pertanyaan}
                            onChange={(e) =>
                                form.setData('pertanyaan', e.target.value)
                            }
                            className="w-full rounded-md border px-3 py-2 text-sm"
                        />
                        {form.errors.pertanyaan && (
                            <p className="mt-1 text-xs text-red-600">
                                {form.errors.pertanyaan}
                            </p>
                        )}
                    </div>

                    <div>
                        <label className="mb-1 block text-sm font-medium">
                            Jawaban
                        </label>
                        <textarea
                            rows={5}
                            value={form.data.jawaban}
                            onChange={(e) =>
                                form.setData('jawaban', e.target.value)
                            }
                            className="w-full rounded-md border px-3 py-2 text-sm"
                        />
                        {form.errors.jawaban && (
                            <p className="mt-1 text-xs text-red-600">
                                {form.errors.jawaban}
                            </p>
                        )}
                    </div>

                    <label className="flex items-center gap-2 text-sm">
                        <input
                            type="checkbox"
                            checked={form.data.aktif}
                            onChange={(e) =>
                                form.setData('aktif', e.target.checked)
                            }
                        />
                        Tampilkan di halaman publik
                    </label>

                    <div className="flex gap-3">
                        <button
                            type="submit"
                            disabled={form.processing}
                            className="rounded-md bg-black px-4 py-2 text-sm font-semibold text-white disabled:opacity-50"
                        >
                            {editId ? 'Simpan Perubahan' : 'Tambah FAQ'}
                        </button>
                        {editId && (
                            <button
                                type="button"
                                onClick={batal}
                                className="rounded-md border px-4 py-2 text-sm"
                            >
                                Batal
                            </button>
                        )}
                    </div>
                </form>

                {/* DAFTAR */}
                <div className="overflow-x-auto rounded-xl border">
                    <table className="w-full text-left text-sm">
                        <thead className="bg-muted/50">
                            <tr>
                                <th className="p-3">#</th>
                                <th className="p-3">Pertanyaan</th>
                                <th className="p-3">Kategori</th>
                                <th className="p-3">Status</th>
                                <th className="p-3 text-right">Aksi</th>
                            </tr>
                        </thead>
                        <tbody className="divide-y">
                            {faqs.map((faq) => (
                                <tr key={faq.id}>
                                    <td className="p-3">{faq.urutan}</td>
                                    <td className="max-w-md p-3">
                                        {faq.pertanyaan}
                                    </td>
                                    <td className="p-3">
                                        {labelKategori[faq.kategori] ??
                                            faq.kategori}
                                    </td>
                                    <td className="p-3">
                                        <button
                                            onClick={() => toggle(faq)}
                                            className={`rounded-full px-3 py-1 text-xs font-semibold ${
                                                faq.aktif
                                                    ? 'bg-green-100 text-green-700'
                                                    : 'bg-gray-200 text-gray-600'
                                            }`}
                                        >
                                            {faq.aktif ? 'Aktif' : 'Nonaktif'}
                                        </button>
                                    </td>
                                    <td className="space-x-3 p-3 text-right">
                                        <button
                                            onClick={() => edit(faq)}
                                            className="font-medium text-blue-600"
                                        >
                                            Edit
                                        </button>
                                        <button
                                            onClick={() => hapus(faq)}
                                            className="font-medium text-red-600"
                                        >
                                            Hapus
                                        </button>
                                    </td>
                                </tr>
                            ))}
                            {faqs.length === 0 && (
                                <tr>
                                    <td
                                        colSpan={5}
                                        className="p-6 text-center text-muted-foreground"
                                    >
                                        Belum ada FAQ.
                                    </td>
                                </tr>
                            )}
                        </tbody>
                    </table>
                </div>
            </div>
        </>
    );
}
