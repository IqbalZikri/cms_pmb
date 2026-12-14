import { useState } from 'react';
import { Head, Link, router } from '@inertiajs/react';
import { Plus } from 'lucide-react';
import BeasiswaTabs from '@/components/beasiswa-tabs';
import { create, destroy, edit } from '@/routes/admin/program';
import { DialogDelete } from '@/components/ui/dialog-form';
import { Button } from '@/components/ui/button';
// import AppLayout from '@/layouts/app-layout'; // bungkus dengan layout admin kamu

type Program = {
    id: number;
    kategori_beasiswa_id: number;
    nama: string;
    urutan: number;
    aktif: boolean;
    kategori: { id: number; nama: string };
};

type KategoriOpsi = { id: number; nama: string };

export default function ProgramBeasiswaIndex({
    programs,
    kategori,
}: {
    programs: Program[];
    kategori: KategoriOpsi[];
}) {
    const [filter, setFilter] = useState('semua');

    const tampil =
        filter === 'semua'
            ? programs
            : programs.filter(
                  (item) => String(item.kategori_beasiswa_id) === filter,
              );

    const hapus = (item: Program) => {
        if (confirm(`Hapus program "${item.nama}"?`)) {
            router.delete(`/admin/beasiswa/program/${item.id}`, {
                preserveScroll: true,
            });
        }
    };

    const toggle = (item: Program) =>
        router.patch(
            `/admin/beasiswa/program/${item.id}/toggle`,
            {},
            { preserveScroll: true },
        );

    return (
        <>
            <Head title="Program Beasiswa" />

            <div className="space-y-6 p-6">
                <h1 className="text-2xl font-bold">Kelola Beasiswa</h1>

                <BeasiswaTabs />

                <div className="flex flex-wrap items-center justify-between gap-3">
                    <select
                        value={filter}
                        onChange={(e) => setFilter(e.target.value)}
                        className="rounded-md border px-3 py-2 text-sm"
                    >
                        <option value="semua">Semua kategori</option>
                        {kategori.map((item) => (
                            <option key={item.id} value={item.id}>
                                {item.nama}
                            </option>
                        ))}
                    </select>

                    <Link
                        href={create()}
                        className="inline-flex items-center gap-2 rounded-md bg-black px-4 py-2 text-sm font-semibold text-white"
                    >
                        <Plus size={16} />
                        Tambah Program
                    </Link>
                </div>

                <div className="overflow-x-auto rounded-xl border">
                    <table className="w-full text-left text-sm">
                        <thead className="bg-muted/50">
                            <tr>
                                <th className="p-3">#</th>
                                <th className="p-3">Program</th>
                                <th className="p-3">Kategori</th>
                                <th className="p-3">Status</th>
                                <th className="p-3 text-right">Aksi</th>
                            </tr>
                        </thead>
                        <tbody className="divide-y">
                            {tampil.map((item) => (
                                <tr key={item.id}>
                                    <td className="p-3">{item.urutan}</td>
                                    <td className="max-w-md p-3 font-medium">
                                        {item.nama}
                                    </td>
                                    <td className="p-3">
                                        {item.kategori?.nama}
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
                                        <Link
                                            href={edit(item.id)}
                                            className="font-medium"
                                        >
                                            <Button>Edit</Button>
                                        </Link>
                                        <DialogDelete
                                            actionUrl={destroy(item.id).url}
                                            title="Program Beasiswa"
                                        />
                                    </td>
                                </tr>
                            ))}

                            {tampil.length === 0 && (
                                <tr>
                                    <td
                                        colSpan={5}
                                        className="p-6 text-center text-muted-foreground"
                                    >
                                        Belum ada program beasiswa.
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

ProgramBeasiswaIndex.layout = {
    breadcrumbs: [
        {
            title: 'Program Beasiswa',
        },
    ],
};
