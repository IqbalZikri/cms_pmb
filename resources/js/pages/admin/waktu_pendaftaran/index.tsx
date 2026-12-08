import Heading from '@/components/heading';
import { Button } from '@/components/ui/button';
import {
    Card,
    CardContent,
    CardDescription,
    CardHeader,
    CardTitle,
} from '@/components/ui/card';
import DialogCreate, { DialogDelete } from '@/components/ui/dialog-form';
import { FormFieldConfig } from '@/components/ui/form-fields';
import {
    Table,
    TableBody,
    TableCell,
    TableHead,
    TableHeader,
    TableRow,
} from '@/components/ui/table';
import waktuPendaftaran, { index } from '@/routes/admin/waktu-pendaftaran';
import { WaktuPendaftaran } from '@/types/waktu-pendaftaran';
import { Head, Link } from '@inertiajs/react';
import { Pencil } from 'lucide-react';

interface Props {
    data: PaginatedData<WaktuPendaftaran>;
}

export default function Index({ data }: Props) {
    const form: FormFieldConfig[] = [
        {
            label: 'Jenjang',
            name: 'jenjang',
            placeholder: 'Jenjang',
        },
        {
            label: 'Tes',
            name: 'tes',
            type: 'number',
            placeholder: 'Tes',
        },
        {
            label: 'Rapor',
            name: 'rapor',
            type: 'number',
            placeholder: 'Rapor',
        },
        {
            label: 'Pindahan',
            name: 'pindahan',
            type: 'number',
            placeholder: 'Pindahan',
        },
        {
            label: 'Beasiswa',
            name: 'beasiswa',
            type: 'number',
            placeholder: 'Beasiswa',
        },
        {
            label: 'RPL TK',
            name: 'rpl_tk',
            type: 'number',
            placeholder: 'RPL TK',
        },
        {
            label: 'RPL PK',
            name: 'rpl_pk',
            type: 'number',
            placeholder: 'RPL PK',
        },
        {
            label: 'Waktu Mulai',
            name: 'waktu_mulai',
            type: 'date',
        },
        {
            label: 'Waktu Berakhir',
            name: 'waktu_berakhir',
            type: 'date',
        },
    ];

    return (
        <>
            <Head title="Waktu Pendaftaran" />
            <div className="flex h-full flex-1 flex-col gap-4 overflow-x-auto rounded-xl p-4">
                <div className="flex justify-between">
                    <Heading
                        title="Waktu Pendaftaran"
                        description="Sesuaikan waktu pendaftaran penerimaan mahasiswa baru"
                    />
                    <DialogCreate
                        form={form}
                        actionUrl={waktuPendaftaran.store().url}
                        title="Waktu Pendaftaran"
                    />
                </div>
                <Card>
                    <CardHeader>
                        <CardTitle>Tabel Data Waktu Pendaftaran</CardTitle>
                        <CardDescription>
                            Data Waktu Pendaftaran
                        </CardDescription>
                    </CardHeader>
                    <CardContent>
                        <Table>
                            <TableHeader>
                                <TableRow>
                                    <TableHead>No.</TableHead>
                                    <TableHead>Jenjang</TableHead>
                                    <TableHead>Tes</TableHead>
                                    <TableHead>Rapor</TableHead>
                                    <TableHead>Pindahan</TableHead>
                                    <TableHead>Beasiswa</TableHead>
                                    <TableHead>RPL TK</TableHead>
                                    <TableHead>RPL PK</TableHead>
                                    <TableHead>Waktu Mulai</TableHead>
                                    <TableHead>Waktu Berakhir</TableHead>
                                    <TableHead>Aksi</TableHead>
                                </TableRow>
                            </TableHeader>
                            <TableBody>
                                {data.data.length === 0 ? (
                                    <TableRow>
                                        <TableCell
                                            colSpan={11}
                                            className="text-center"
                                        >
                                            Belum ada data waktu pendaftaran.
                                        </TableCell>
                                    </TableRow>
                                ) : (
                                    <>
                                        {data.data.map((item, index) => (
                                            <>
                                                <TableRow>
                                                    <TableCell>
                                                        {index + 1}
                                                    </TableCell>
                                                    <TableCell>
                                                        {item.jenjang}
                                                    </TableCell>
                                                    <TableCell>
                                                        {item.tes}
                                                    </TableCell>
                                                    <TableCell>
                                                        {item.rapor}
                                                    </TableCell>
                                                    <TableCell>
                                                        {item.pindahan}
                                                    </TableCell>
                                                    <TableCell>
                                                        {item.beasiswa}
                                                    </TableCell>
                                                    <TableCell>
                                                        {item.rpl_tk}
                                                    </TableCell>
                                                    <TableCell>
                                                        {item.rpl_pk}
                                                    </TableCell>
                                                    <TableCell>
                                                        {item.waktu_mulai}
                                                    </TableCell>
                                                    <TableCell>
                                                        {item.waktu_berakhir}
                                                    </TableCell>
                                                    <TableCell>
                                                        <div className="flex">
                                                            <Link
                                                                href={waktuPendaftaran.edit(
                                                                    item.id,
                                                                )}
                                                                viewTransition
                                                            >
                                                                <Button>
                                                                    <Pencil />
                                                                </Button>
                                                            </Link>
                                                            <DialogDelete
                                                                title="Waktu Pendaftaran"
                                                                actionUrl={
                                                                    waktuPendaftaran.destroy(
                                                                        item.id,
                                                                    ).url
                                                                }
                                                            />
                                                        </div>
                                                    </TableCell>
                                                </TableRow>
                                            </>
                                        ))}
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
            title: 'Waktu Pendaftaran',
        },
    ],
};
