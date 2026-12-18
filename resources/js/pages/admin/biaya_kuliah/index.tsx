import Heading from '@/components/heading';
import Pagination from '@/components/pagination';
import { Button } from '@/components/ui/button';
import {
    Card,
    CardContent,
    CardDescription,
    CardHeader,
    CardTitle,
} from '@/components/ui/card';
import DialogCreate, {
    DialogDelete,
    DialogEdit,
} from '@/components/ui/dialog-form';
import { FormFieldConfig } from '@/components/ui/form-fields';
import {
    Table,
    TableBody,
    TableCell,
    TableHead,
    TableHeader,
    TableRow,
} from '@/components/ui/table';
import { formatAngka } from '@/lib/utils';
import biayaKuliah, { storeKomponenBiaya } from '@/routes/admin/biayaKuliah';
import { biayaPendaftaran, dpp, komponenBiaya } from '@/types/biaya-kuliah';
import { Fakultas } from '@/types/fakultas';
import { Prodi } from '@/types/prodi';
import { Head, Link } from '@inertiajs/react';
import { useState } from 'react';

interface Props {
    komponenBiaya: PaginatedData<komponenBiaya>;
    biayaPendaftaran: PaginatedData<biayaPendaftaran>;
    dpp: PaginatedData<dpp>;
    prodi: Prodi[];
    fakultas: Fakultas[];
}

export default function Index({
    komponenBiaya,
    biayaPendaftaran,
    dpp,
    prodi,
    fakultas,
}: Props) {
    const [selectedFakultas, setSelectedFakultas] = useState('');
    const [selectedProdi, setSelectedProdi] = useState('');
    const filteredProdi = prodi.filter(
        (item) => String(item.fakultas_id) === selectedFakultas,
    );

    const formKomponenBiaya: FormFieldConfig[] = [
        {
            label: 'Nama Komponen',
            name: 'nm_komponen',
            placeholder: 'Nama Komponen',
            required: true,
        },
        {
            label: 'Deskripsi',
            name: 'deskripsi',
            placeholder: 'Deskripsi',
            required: true,
        },
    ];

    const formBiayaPendaftaran: FormFieldConfig[] = [
        {
            label: 'Prodi',
            name: 'prodi_id',
            type: 'select',
            options: prodi.map((p) => ({
                label: `${p.jenjang} ${p.nm_prodi}`,
                value: String(p.id),
            })),
        },
        {
            label: 'Biaya Tes',
            name: 'tes',
            type: 'number',
            placeholder: 'Biaya Tes',
        },
        {
            label: 'Biaya Rapor',
            name: 'rapor',
            type: 'number',
            placeholder: 'Biaya Rapor',
        },
        {
            label: 'Biaya Beasiswa',
            name: 'beasiswa',
            type: 'number',
            placeholder: 'Biaya Beasiswa',
        },
        {
            label: 'Biaya Pindahan',
            name: 'pindahan',
            type: 'number',
            placeholder: 'Biaya Pindahan',
        },
        {
            label: 'Biaya RPL TK',
            name: 'rpl_tk',
            type: 'number',
            placeholder: 'Biaya RPL TK',
        },
        {
            label: 'Biaya RPL PK',
            name: 'rpl_pk',
            type: 'number',
            placeholder: 'Biaya RPL PK',
        },
    ];

    const jenisKelas = [
        {
            key: 'reguler',
            label: 'Reguler',
        },
        {
            key: 'hybrid',
            label: 'Hybrid',
        },
        {
            key: 'rpl',
            label: 'Rpl',
        },
    ];

    const formDpp: FormFieldConfig[] = [
        {
            label: 'Fakultas',
            name: 'fakultas_id',
            type: 'select',
            value: selectedFakultas,
            options: fakultas.map((item) => ({
                label: item.nm_fakultas,
                value: String(item.id),
            })),
            onChange: (value) => {
                setSelectedFakultas(value);
                setSelectedProdi('');
            },
        },
        {
            label: 'Prodi',
            name: 'prodi_id',
            type: 'select',
            value: selectedProdi,
            options: filteredProdi.map((item) => ({
                label: `${item.jenjang} ${item.nm_prodi}`,
                value: String(item.id),
            })),
            onChange: setSelectedProdi,
            placeholder: 'Pilih Program Studi',
        },
        {
            label: 'Jenis Kelas',
            name: 'jenis_kelas',
            type: 'select',
            options: jenisKelas.map((item) => ({
                label: item.label,
                value: item.key,
            })),
            placeholder: 'Jenis Kelas',
        },
        {
            label: 'SPP / Bulan',
            name: 'spp_bulan',
            type: 'number',
            placeholder: 'SPP / Bulan',
        },
        {
            label: 'Dana Pengembangan',
            name: 'dana_pengembangan',
            type: 'number',
            placeholder: 'Dana Pengembangan',
        },
        {
            label: 'Kegiatan',
            name: 'kegiatan',
            type: 'number',
            placeholder: 'Kegiatan',
        },
        {
            label: 'Kebutuhan',
            name: 'kebutuhan',
            type: 'number',
            placeholder: 'Kebutuhan',
        },
    ];

    return (
        <>
            <Head title="Biaya Kuliah" />
            <div className="flex h-full flex-1 flex-col gap-4 overflow-x-auto rounded-xl p-4">
                <div className="flex flex-wrap justify-between">
                    <Heading
                        title="Biaya Kuliah"
                        description="Biaya kuliah masing-masing program studi"
                    />
                    <div className="flex flex-wrap gap-2">
                        <DialogCreate
                            title="Tambah Komponen Biaya"
                            form={formKomponenBiaya}
                            actionUrl={storeKomponenBiaya().url}
                            deskripsi="Komponen Biaya"
                        />
                        <DialogCreate
                            title="Tambah Biaya Pendaftaran"
                            form={formBiayaPendaftaran}
                            actionUrl={biayaKuliah.storeBiayaPendaftaran().url}
                            deskripsi="Biaya Pendaftaran"
                        />
                        <DialogCreate
                            title="Dana Penunjang Pendidikan"
                            form={formDpp}
                            actionUrl={biayaKuliah.storeDpp().url}
                            deskripsi="Dana Penunjang Pendidikan"
                        />
                    </div>
                </div>
                <Card>
                    <CardHeader>
                        <CardTitle>Komponen Biaya</CardTitle>
                        <CardDescription>
                            Kenali berbagai komponen biaya pendidikan dan
                            rincian pembayaran yang perlu dipersiapkan selama
                            menempuh perkuliahan.
                        </CardDescription>
                    </CardHeader>
                    <CardContent>
                        <Table>
                            <TableHeader>
                                <TableRow>
                                    <TableHead>No.</TableHead>
                                    <TableHead>Komponen Biaya</TableHead>
                                    <TableHead>Deskripsi</TableHead>
                                    <TableHead>Aksi</TableHead>
                                </TableRow>
                            </TableHeader>
                            <TableBody>
                                {komponenBiaya.data.length === 0 ? (
                                    <TableRow>
                                        <TableCell
                                            colSpan={4}
                                            className="text-center"
                                        >
                                            Komponen biaya belum ditambahkan.
                                        </TableCell>
                                    </TableRow>
                                ) : (
                                    <>
                                        {komponenBiaya.data.map(
                                            (item, index) => (
                                                <TableRow>
                                                    <TableCell>
                                                        {index + 1}
                                                    </TableCell>
                                                    <TableCell>
                                                        {item.nm_komponen}
                                                    </TableCell>
                                                    <TableCell>
                                                        {item.deskripsi}
                                                    </TableCell>
                                                    <TableCell>
                                                        <div className="flex gap-2">
                                                            <DialogEdit
                                                                title="Komponen Biaya"
                                                                form={
                                                                    formKomponenBiaya
                                                                }
                                                                actionUrl={
                                                                    biayaKuliah.updateKomponenBiaya(
                                                                        item.id,
                                                                    ).url
                                                                }
                                                                initialData={
                                                                    item
                                                                }
                                                            />
                                                            <DialogDelete
                                                                title="Komponen Biaya"
                                                                actionUrl={
                                                                    biayaKuliah.destroyKomponenBiaya(
                                                                        item.id,
                                                                    ).url
                                                                }
                                                            />
                                                        </div>
                                                    </TableCell>
                                                </TableRow>
                                            ),
                                        )}
                                    </>
                                )}
                            </TableBody>
                        </Table>
                    </CardContent>
                </Card>

                <Card>
                    <CardHeader>
                        <CardTitle>Daftar Biaya Pendaftaran</CardTitle>
                        <CardDescription>
                            Informasi biaya pendaftaran mahasiswa baru, termasuk
                            rincian pembayaran dan ketentuan administrasi untuk
                            memulai proses penerimaan mahasiswa di Universitas
                            Cendekia Abditama.
                        </CardDescription>
                    </CardHeader>
                    <CardContent>
                        <Table>
                            <TableHeader>
                                <TableRow>
                                    <TableHead>No.</TableHead>
                                    <TableHead>Nama Prodi</TableHead>
                                    <TableHead>Tes</TableHead>
                                    <TableHead>Rapor</TableHead>
                                    <TableHead>Beasiswa</TableHead>
                                    <TableHead>Pindahan</TableHead>
                                    <TableHead>RPL TK</TableHead>
                                    <TableHead>RPL PK</TableHead>
                                    <TableHead>Aksi</TableHead>
                                </TableRow>
                            </TableHeader>
                            <TableBody>
                                {biayaPendaftaran.data.length === 0 ? (
                                    <TableRow>
                                        <TableCell
                                            colSpan={9}
                                            className="text-center"
                                        >
                                            Biaya pendaftaran belum ditambahkan.
                                        </TableCell>
                                    </TableRow>
                                ) : (
                                    <>
                                        {biayaPendaftaran.data.map(
                                            (item, index) => (
                                                <TableRow key={item.id}>
                                                    <TableCell>
                                                        {index + 1}
                                                    </TableCell>
                                                    <TableCell>
                                                        {item.prodi.jenjang}{' '}
                                                        {item.prodi.nm_prodi}
                                                    </TableCell>
                                                    <TableCell>
                                                        {formatAngka(item.tes)}
                                                    </TableCell>
                                                    <TableCell>
                                                        {formatAngka(
                                                            item.rapor,
                                                        )}
                                                    </TableCell>
                                                    <TableCell>
                                                        {formatAngka(
                                                            item.beasiswa,
                                                        )}
                                                    </TableCell>
                                                    <TableCell>
                                                        {formatAngka(
                                                            item.pindahan,
                                                        )}
                                                    </TableCell>
                                                    <TableCell>
                                                        {formatAngka(
                                                            item.rpl_tk,
                                                        )}
                                                    </TableCell>
                                                    <TableCell>
                                                        {formatAngka(
                                                            item.rpl_pk,
                                                        )}
                                                    </TableCell>
                                                    <TableCell className="flex gap-2">
                                                        <DialogEdit
                                                            actionUrl={
                                                                biayaKuliah.updateBiayaPendaftaran(
                                                                    item.id,
                                                                ).url
                                                            }
                                                            form={
                                                                formBiayaPendaftaran
                                                            }
                                                            initialData={item}
                                                            title="Biaya Pendaftaran"
                                                        />
                                                        <DialogDelete
                                                            title="Biaya Pendaftaran"
                                                            actionUrl={
                                                                biayaKuliah.destroyBiayaPendaftaran(
                                                                    item.id,
                                                                ).url
                                                            }
                                                        />
                                                    </TableCell>
                                                </TableRow>
                                            ),
                                        )}
                                    </>
                                )}
                            </TableBody>
                        </Table>
                    </CardContent>
                </Card>

                <Card>
                    <CardHeader>
                        <CardTitle>Dana Penunjang Pendidikan (DPP)</CardTitle>
                        <CardDescription>Data DPP</CardDescription>
                    </CardHeader>
                    <CardContent>
                        <Table>
                            <TableHeader>
                                <TableRow>
                                    <TableHead>No.</TableHead>
                                    <TableHead>Program Studi</TableHead>
                                    <TableHead>Jenis Kelas</TableHead>
                                    <TableHead>SPP / Bulan</TableHead>
                                    <TableHead>Dana Pengembangan</TableHead>
                                    <TableHead>Kegiatan</TableHead>
                                    <TableHead>Kebutuhan</TableHead>
                                    <TableHead>Total</TableHead>
                                    <TableHead>Aksi</TableHead>
                                </TableRow>
                            </TableHeader>
                            <TableBody>
                                {dpp.data.length === 0 ? (
                                    <TableRow>
                                        <TableCell
                                            colSpan={8}
                                            className="text-center"
                                        >
                                            Belum ada data DPP.
                                        </TableCell>
                                    </TableRow>
                                ) : (
                                    <>
                                        {fakultas.map((item) => (
                                            <>
                                                <TableRow key={item.id}>
                                                    <TableCell
                                                        colSpan={9}
                                                        className="bg-green-500 text-center"
                                                    >
                                                        {item.nm_fakultas}
                                                    </TableCell>
                                                </TableRow>
                                                {dpp.data
                                                    .filter(
                                                        (itemDpp) =>
                                                            itemDpp.fakultas_id ===
                                                            item.id,
                                                    )
                                                    .map((itemDpp, index) => {
                                                        const total =
                                                            Number(
                                                                itemDpp.spp_bulan,
                                                            ) +
                                                            Number(
                                                                itemDpp.dana_pengembangan,
                                                            ) +
                                                            Number(
                                                                itemDpp.kegiatan,
                                                            ) +
                                                            Number(
                                                                itemDpp.kebutuhan,
                                                            );

                                                        return (
                                                            <TableRow
                                                                key={itemDpp.id}
                                                            >
                                                                <TableCell>
                                                                    {index + 1}
                                                                </TableCell>
                                                                <TableCell>
                                                                    {
                                                                        itemDpp
                                                                            .prodi
                                                                            .nm_prodi
                                                                    }
                                                                </TableCell>
                                                                <TableCell>
                                                                    {
                                                                        itemDpp.jenis_kelas
                                                                    }
                                                                </TableCell>
                                                                <TableCell>
                                                                    {formatAngka(
                                                                        itemDpp.spp_bulan,
                                                                    )}
                                                                </TableCell>
                                                                <TableCell>
                                                                    {formatAngka(
                                                                        itemDpp.dana_pengembangan,
                                                                    )}
                                                                </TableCell>
                                                                <TableCell>
                                                                    {formatAngka(
                                                                        itemDpp.kegiatan,
                                                                    )}
                                                                </TableCell>
                                                                <TableCell>
                                                                    {formatAngka(
                                                                        itemDpp.kebutuhan,
                                                                    )}
                                                                </TableCell>
                                                                <TableCell>
                                                                    {formatAngka(
                                                                        total,
                                                                    )}
                                                                </TableCell>
                                                                <TableCell>
                                                                    <div className="flex flex-wrap gap-3">
                                                                        <DialogEdit
                                                                            form={
                                                                                formDpp
                                                                            }
                                                                            title="Dana Penunjang Pendidikan"
                                                                            initialData={
                                                                                itemDpp
                                                                            }
                                                                            actionUrl={
                                                                                biayaKuliah.updateDpp(
                                                                                    itemDpp.id,
                                                                                )
                                                                                    .url
                                                                            }
                                                                        />
                                                                        <DialogDelete
                                                                            title="Dana Penunjang Pendidikan"
                                                                            actionUrl={
                                                                                biayaKuliah.destroyDpp(
                                                                                    itemDpp.id,
                                                                                )
                                                                                    .url
                                                                            }
                                                                        />
                                                                    </div>
                                                                </TableCell>
                                                            </TableRow>
                                                        );
                                                    })}
                                            </>
                                        ))}
                                    </>
                                )}
                            </TableBody>
                        </Table>
                        <Pagination
                            links={dpp.links}
                            from={dpp.from}
                            to={dpp.to}
                            total={dpp.total}
                        />
                    </CardContent>
                </Card>
            </div>
        </>
    );
}

Index.layout = {
    breadcrumbs: [
        {
            title: 'Biaya Kuliah',
        },
    ],
};
