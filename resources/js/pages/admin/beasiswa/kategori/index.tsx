import { useState } from 'react';
import { Head, router, useForm } from '@inertiajs/react';
import BeasiswaTabs from '@/components/beasiswa-tabs';
import { Ikon } from '@/lib/beasiswa-icons';
// import AppLayout from '@/layouts/app-layout'; // bungkus dengan layout admin kamu

type Kategori = {
    id: number;
    nama: string;
    slogan: string | null;
    deskripsi: string | null;
    icon: string;
    urutan: number;
    aktif: boolean;
    programs_count: number;
};

export default function KategoriBeasiswaIndex({
    kategori,
    icons,
}: {
    kategori: Kategori[];
    icons: string[];
}) {
    const [editId, setEditId] = useState<number | null>(null);

    const form = useForm({
        nama: '',
        slogan: '',
        deskripsi: '',
        icon: icons[0],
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

        if (editId) form.put(`/admin/beasiswa/kategori/${editId}`, opsi);
        else form.post('/admin/beasiswa/kategori', opsi);
    };

    const edit = (item: Kategori) => {
        setEditId(item.id);
        form.setData({
            nama: item.nama,
            slogan: item.slogan ?? '',
            deskripsi: item.deskripsi ?? '',
            icon: item.icon,
            urutan: item.urutan,
            aktif: item.aktif,
        });
        window.scrollTo({ top: 0, behavior: 'smooth' });
    };

    const hapus = (item: Kategori) => {
        const peringatan =
            item.programs_count > 0
                ? `Hapus kategori "${item.nama}"? ${item.programs_count} program di dalamnya ikut terhapus.`
                : `Hapus kategori "${item.nama}"?`;

        if (confirm(peringatan)) {
            router.delete(`/admin/beasiswa/kategori/${item.id}`, {
                preserveScroll: true,
            });
        }
    };

    const toggle = (item: Kategori) =>
        router.patch(
            `/admin/beasiswa/kategori/${item.id}/toggle`,
            {},
            { preserveScroll: true },
        );

    return (
        <>
            <Head title="Kategori Beasiswa" />

            <div className="mx-auto max-w-5xl space-y-8 p-6">
                <h1 className="text-2xl font-bold">Kelola Beasiswa</h1>

                <BeasiswaTabs />

                {/* FORM */}
                <form
                    onSubmit={submit}
                    className="space-y-4 rounded-xl border p-5"
                >
                    <h2 className="font-semibold">
                        {editId ? 'Edit Kategori' : 'Tambah Kategori'}
                    </h2>

                    <div className="grid gap-4 sm:grid-cols-[1fr_200px_120px]">
                        <div>
                            <label className="mb-1 block text-sm font-medium">
                                Nama kategori
                            </label>
                            <input
                                value={form.data.nama}
                                onChange={(e) =>
                                    form.setData('nama', e.target.value)
                                }
                                className="w-full rounded-md border px-3 py-2 text-sm"
                            />
                            {form.errors.nama && (
                                <p className="mt-1 text-xs text-red-600">
                                    {form.errors.nama}
                                </p>
                            )}
                        </div>

                        <div>
                            <label className="mb-1 block text-sm font-medium">
                                Ikon
                            </label>
                            <div className="flex items-center gap-2">
                                <span className="flex size-10 shrink-0 items-center justify-center rounded-md border">
                                    <Ikon name={form.data.icon} />
                                </span>
                                <select
                                    value={form.data.icon}
                                    onChange={(e) =>
                                        form.setData('icon', e.target.value)
                                    }
                                    className="w-full rounded-md border px-3 py-2 text-sm"
                                >
                                    {icons.map((key) => (
                                        <option key={key} value={key}>
                                            {key}
                                        </option>
                                    ))}
                                </select>
                            </div>
                            {form.errors.icon && (
                                <p className="mt-1 text-xs text-red-600">
                                    {form.errors.icon}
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
                            Slogan
                        </label>
                        <input
                            value={form.data.slogan}
                            onChange={(e) =>
                                form.setData('slogan', e.target.value)
                            }
                            className="w-full rounded-md border px-3 py-2 text-sm"
                        />
                        {form.errors.slogan && (
                            <p className="mt-1 text-xs text-red-600">
                                {form.errors.slogan}
                            </p>
                        )}
                    </div>

                    <div>
                        <label className="mb-1 block text-sm font-medium">
                            Deskripsi
                        </label>
                        <textarea
                            rows={3}
                            value={form.data.deskripsi}
                            onChange={(e) =>
                                form.setData('deskripsi', e.target.value)
                            }
                            className="w-full rounded-md border px-3 py-2 text-sm"
                        />
                        {form.errors.deskripsi && (
                            <p className="mt-1 text-xs text-red-600">
                                {form.errors.deskripsi}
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
                            {editId ? 'Simpan Perubahan' : 'Tambah Kategori'}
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
                                <th className="p-3">Kategori</th>
                                <th className="p-3">Program</th>
                                <th className="p-3">Status</th>
                                <th className="p-3 text-right">Aksi</th>
                            </tr>
                        </thead>
                        <tbody className="divide-y">
                            {kategori.map((item) => (
                                <tr key={item.id}>
                                    <td className="p-3">{item.urutan}</td>
                                    <td className="p-3">
                                        <div className="flex items-center gap-3">
                                            <span className="flex size-9 shrink-0 items-center justify-center rounded-md border">
                                                <Ikon name={item.icon} />
                                            </span>
                                            <div>
                                                <p className="font-medium">
                                                    {item.nama}
                                                </p>
                                                {item.slogan && (
                                                    <p className="text-xs text-muted-foreground">
                                                        {item.slogan}
                                                    </p>
                                                )}
                                            </div>
                                        </div>
                                    </td>
                                    <td className="p-3">
                                        {item.programs_count} program
                                    </td>
                                    <td className="p-3">
                                        <button
                                            onClick={() => toggle(item)}
                                            className={`rounded-full px-3 py-1 text-xs font-semibold ${
                                                item.aktif
                                                    ? 'bg-green-100 text-green-700'
                                                    : 'bg-gray-200 text-gray-600'
                                            }`}
                                        >
                                            {item.aktif ? 'Aktif' : 'Nonaktif'}
                                        </button>
                                    </td>
                                    <td className="space-x-3 p-3 text-right">
                                        <button
                                            onClick={() => edit(item)}
                                            className="font-medium text-blue-600"
                                        >
                                            Edit
                                        </button>
                                        <button
                                            onClick={() => hapus(item)}
                                            className="font-medium text-red-600"
                                        >
                                            Hapus
                                        </button>
                                    </td>
                                </tr>
                            ))}

                            {kategori.length === 0 && (
                                <tr>
                                    <td
                                        colSpan={5}
                                        className="p-6 text-center text-muted-foreground"
                                    >
                                        Belum ada kategori.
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