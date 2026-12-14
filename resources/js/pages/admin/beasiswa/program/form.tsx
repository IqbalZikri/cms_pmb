import { Head, Link, useForm } from '@inertiajs/react';
import { Plus, Trash2 } from 'lucide-react';
import ListInput from '@/components/list-input';
import { Ikon } from '@/lib/beasiswa-icons';
import type { ProgramBeasiswa, TautanBeasiswa } from '@/types/program-beasiswa';
// import AppLayout from '@/layouts/app-layout'; // bungkus dengan layout admin kamu

type KategoriOpsi = { id: number; nama: string };

interface Props {
    program: ProgramBeasiswa | null; // null = mode tambah
    kategori: KategoriOpsi[];
    icons: string[];
}

export default function ProgramBeasiswaForm({
    program,
    kategori,
    icons,
}: Props) {
    const form = useForm({
        kategori_beasiswa_id: String(
            program?.kategori_beasiswa_id ?? kategori[0]?.id ?? '',
        ),
        nama: program?.nama ?? '',
        slogan: program?.slogan ?? '',
        deskripsi: program?.deskripsi ?? '',
        icon: program?.icon ?? icons[0],

        ketentuan_umum: (program?.ketentuan_umum ?? []) as string[],
        persyaratan: (program?.persyaratan ?? []) as string[],
        seleksi: (program?.seleksi ?? []) as string[],
        keunggulan: (program?.keunggulan ?? []) as string[],
        mekanisme: (program?.mekanisme ?? []) as string[],
        catatan: (program?.catatan ?? []) as string[],
        tautan: (program?.tautan ?? []) as TautanBeasiswa[],

        pembiayaan: program?.pembiayaan ?? '',
        pelaksanaan: program?.pelaksanaan ?? '',
        status_prosedur: program?.status_prosedur ?? '',

        urutan: (program?.urutan ?? '') as string | number,
        aktif: program?.aktif ?? true,
    });

    // Error validasi bersarang, misalnya "persyaratan.2" atau "tautan.0.url"
    const errors = form.errors as Record<string, string>;
    const errorDaftar = (nama: string) =>
        Object.entries(errors).find(
            ([kunci]) => kunci === nama || kunci.startsWith(`${nama}.`),
        )?.[1];

    const submit = (e: React.FormEvent) => {
        e.preventDefault();

        if (program) form.put(`/admin/beasiswa/program/${program.id}`);
        else form.post('/admin/beasiswa/program');
    };

    const ubahTautan = (
        index: number,
        kunci: keyof TautanBeasiswa,
        nilai: string,
    ) =>
        form.setData(
            'tautan',
            form.data.tautan.map((item, i) =>
                i === index ? { ...item, [kunci]: nilai } : item,
            ),
        );

    return (
        <>
            <Head
                title={
                    program
                        ? 'Edit Program Beasiswa'
                        : 'Tambah Program Beasiswa'
                }
            />

            <div className="mx-auto max-w-4xl space-y-6 p-6">
                <div className="flex items-center justify-between gap-4">
                    <h1 className="text-2xl font-bold">
                        {program
                            ? 'Edit Program Beasiswa'
                            : 'Tambah Program Beasiswa'}
                    </h1>
                    <Link
                        href="/admin/beasiswa/program"
                        className="text-sm text-muted-foreground hover:text-black"
                    >
                        Kembali ke daftar
                    </Link>
                </div>

                <form onSubmit={submit} className="space-y-8">
                    {/* INFORMASI UTAMA */}
                    <section className="space-y-4 rounded-xl border p-5">
                        <h2 className="font-semibold">Informasi utama</h2>

                        <div className="grid gap-4 sm:grid-cols-2">
                            <div>
                                <label className="mb-1 block text-sm font-medium">
                                    Kategori
                                </label>
                                <select
                                    value={form.data.kategori_beasiswa_id}
                                    onChange={(e) =>
                                        form.setData(
                                            'kategori_beasiswa_id',
                                            e.target.value,
                                        )
                                    }
                                    className="w-full rounded-md border px-3 py-2 text-sm"
                                >
                                    {kategori.map((item) => (
                                        <option key={item.id} value={item.id}>
                                            {item.nama}
                                        </option>
                                    ))}
                                </select>
                                {errors.kategori_beasiswa_id && (
                                    <p className="mt-1 text-xs text-red-600">
                                        {errors.kategori_beasiswa_id}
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
                                {errors.icon && (
                                    <p className="mt-1 text-xs text-red-600">
                                        {errors.icon}
                                    </p>
                                )}
                            </div>
                        </div>

                        <div>
                            <label className="mb-1 block text-sm font-medium">
                                Nama program
                            </label>
                            <input
                                value={form.data.nama}
                                onChange={(e) =>
                                    form.setData('nama', e.target.value)
                                }
                                className="w-full rounded-md border px-3 py-2 text-sm"
                            />
                            {errors.nama && (
                                <p className="mt-1 text-xs text-red-600">
                                    {errors.nama}
                                </p>
                            )}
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
                            {errors.slogan && (
                                <p className="mt-1 text-xs text-red-600">
                                    {errors.slogan}
                                </p>
                            )}
                        </div>

                        <div>
                            <label className="mb-1 block text-sm font-medium">
                                Deskripsi
                            </label>
                            <textarea
                                rows={4}
                                value={form.data.deskripsi}
                                onChange={(e) =>
                                    form.setData('deskripsi', e.target.value)
                                }
                                className="w-full rounded-md border px-3 py-2 text-sm"
                            />
                            {errors.deskripsi && (
                                <p className="mt-1 text-xs text-red-600">
                                    {errors.deskripsi}
                                </p>
                            )}
                        </div>
                    </section>

                    {/* DAFTAR POIN */}
                    <section className="space-y-6 rounded-xl border p-5">
                        <div>
                            <h2 className="font-semibold">Isi detail</h2>
                            <p className="text-xs text-muted-foreground">
                                Bagian yang dikosongkan tidak akan tampil di
                                halaman publik.
                            </p>
                        </div>

                        <ListInput
                            label="Ketentuan umum"
                            values={form.data.ketentuan_umum}
                            onChange={(v) => form.setData('ketentuan_umum', v)}
                            error={errorDaftar('ketentuan_umum')}
                        />

                        <ListInput
                            label="Persyaratan pendaftaran"
                            values={form.data.persyaratan}
                            onChange={(v) => form.setData('persyaratan', v)}
                            error={errorDaftar('persyaratan')}
                            numbered
                        />

                        <ListInput
                            label="Mekanisme dan seleksi"
                            hint="Urutan langkah penting, gunakan tombol panah untuk mengatur."
                            values={form.data.seleksi}
                            onChange={(v) => form.setData('seleksi', v)}
                            error={errorDaftar('seleksi')}
                            numbered
                        />

                        <ListInput
                            label="Keunggulan beasiswa"
                            values={form.data.keunggulan}
                            onChange={(v) => form.setData('keunggulan', v)}
                            error={errorDaftar('keunggulan')}
                        />

                        <ListInput
                            label="Tahapan pendaftaran"
                            values={form.data.mekanisme}
                            onChange={(v) => form.setData('mekanisme', v)}
                            error={errorDaftar('mekanisme')}
                            numbered
                        />

                        <ListInput
                            label="Catatan informasi"
                            values={form.data.catatan}
                            onChange={(v) => form.setData('catatan', v)}
                            error={errorDaftar('catatan')}
                        />
                    </section>

                    {/* TEKS BEBAS */}
                    <section className="space-y-4 rounded-xl border p-5">
                        <h2 className="font-semibold">
                            Pembiayaan, pelaksanaan, dan alur
                        </h2>

                        <div>
                            <label className="mb-1 block text-sm font-medium">
                                Ketentuan pembiayaan
                            </label>
                            <textarea
                                rows={3}
                                value={form.data.pembiayaan}
                                onChange={(e) =>
                                    form.setData('pembiayaan', e.target.value)
                                }
                                className="w-full rounded-md border px-3 py-2 text-sm"
                            />
                            {errors.pembiayaan && (
                                <p className="mt-1 text-xs text-red-600">
                                    {errors.pembiayaan}
                                </p>
                            )}
                        </div>

                        <div>
                            <label className="mb-1 block text-sm font-medium">
                                Pelaksanaan
                            </label>
                            <textarea
                                rows={3}
                                value={form.data.pelaksanaan}
                                onChange={(e) =>
                                    form.setData('pelaksanaan', e.target.value)
                                }
                                className="w-full rounded-md border px-3 py-2 text-sm"
                            />
                            {errors.pelaksanaan && (
                                <p className="mt-1 text-xs text-red-600">
                                    {errors.pelaksanaan}
                                </p>
                            )}
                        </div>

                        <div>
                            <label className="mb-1 block text-sm font-medium">
                                Status alur penerimaan
                            </label>
                            <textarea
                                rows={2}
                                value={form.data.status_prosedur}
                                onChange={(e) =>
                                    form.setData(
                                        'status_prosedur',
                                        e.target.value,
                                    )
                                }
                                className="w-full rounded-md border px-3 py-2 text-sm"
                            />
                            {errors.status_prosedur && (
                                <p className="mt-1 text-xs text-red-600">
                                    {errors.status_prosedur}
                                </p>
                            )}
                        </div>
                    </section>

                    {/* TAUTAN */}
                    <section className="space-y-3 rounded-xl border p-5">
                        <h2 className="font-semibold">
                            Tautan pendaftaran dan informasi
                        </h2>

                        {form.data.tautan.map((item, index) => (
                            <div key={index} className="space-y-1">
                                <div className="flex flex-wrap items-start gap-2">
                                    <input
                                        value={item.label}
                                        onChange={(e) =>
                                            ubahTautan(
                                                index,
                                                'label',
                                                e.target.value,
                                            )
                                        }
                                        placeholder="Teks tombol"
                                        className="min-w-0 flex-1 rounded-md border px-3 py-2 text-sm sm:max-w-xs"
                                    />
                                    <input
                                        value={item.url}
                                        onChange={(e) =>
                                            ubahTautan(
                                                index,
                                                'url',
                                                e.target.value,
                                            )
                                        }
                                        placeholder="https://..."
                                        className="min-w-0 flex-[2] rounded-md border px-3 py-2 text-sm"
                                    />
                                    <button
                                        type="button"
                                        onClick={() =>
                                            form.setData(
                                                'tautan',
                                                form.data.tautan.filter(
                                                    (_, i) => i !== index,
                                                ),
                                            )
                                        }
                                        aria-label="Hapus tautan"
                                        className="rounded-md border border-red-200 p-2.5 text-red-600"
                                    >
                                        <Trash2 size={14} />
                                    </button>
                                </div>
                                {(errors[`tautan.${index}.label`] ||
                                    errors[`tautan.${index}.url`]) && (
                                    <p className="text-xs text-red-600">
                                        {errors[`tautan.${index}.label`] ??
                                            errors[`tautan.${index}.url`]}
                                    </p>
                                )}
                            </div>
                        ))}

                        <button
                            type="button"
                            onClick={() =>
                                form.setData('tautan', [
                                    ...form.data.tautan,
                                    { label: '', url: '' },
                                ])
                            }
                            className="inline-flex items-center gap-1.5 rounded-md border px-3 py-1.5 text-sm"
                        >
                            <Plus size={14} />
                            Tambah tautan
                        </button>
                    </section>

                    {/* PENGATURAN */}
                    <section className="space-y-4 rounded-xl border p-5">
                        <h2 className="font-semibold">Pengaturan tampil</h2>

                        <div className="max-w-[160px]">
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
                            {errors.urutan && (
                                <p className="mt-1 text-xs text-red-600">
                                    {errors.urutan}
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
                    </section>

                    <div className="flex gap-3">
                        <button
                            type="submit"
                            disabled={form.processing}
                            className="rounded-md bg-black px-5 py-2.5 text-sm font-semibold text-white disabled:opacity-50"
                        >
                            {form.processing
                                ? 'Menyimpan...'
                                : program
                                  ? 'Simpan Perubahan'
                                  : 'Tambah Program'}
                        </button>
                        <Link
                            href="/admin/beasiswa/program"
                            className="rounded-md border px-5 py-2.5 text-sm"
                        >
                            Batal
                        </Link>
                    </div>
                </form>
            </div>
        </>
    );
}
