import Heading from '@/components/heading';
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
import { biayaPendaftaran, komponenBiaya } from '@/types/biaya-kuliah';
import { Prodi } from '@/types/prodi';
import { Head, Link } from '@inertiajs/react';

interface Props {
    komponenBiaya: PaginatedData<komponenBiaya>;
    biayaPendaftaran: PaginatedData<biayaPendaftaran>;
    prodi: Prodi[];
}

export default function Index({
    komponenBiaya,
    biayaPendaftaran,
    prodi,
}: Props) {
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

    return (
        <>
            <Head title="Biaya Kuliah" />
            <div className="flex h-full flex-1 flex-col gap-4 overflow-x-auto rounded-xl p-4">
                <div className="flex justify-between flex-wrap">
                    <Heading
                        title="Biaya Kuliah"
                        description="Biaya kuliah masing-masing program studi"
                    />
                    <div className="flex gap-2 flex-wrap">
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
                                            colSpan={8}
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
