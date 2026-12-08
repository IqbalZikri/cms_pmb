import Heading from '@/components/heading';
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
import { formatTanggal } from '@/lib/utils';
import { destroy, store, update } from '@/routes/admin/periode-akademik';
import { PeriodeAkademikType } from '@/types/periode-akademik';
import { Head } from '@inertiajs/react';
import { CalendarRange } from 'lucide-react';

interface Props {
    datas: PaginatedData<PeriodeAkademikType>;
}

export default function PeriodeAkademik({ datas }: Props) {
    const form: FormFieldConfig[] = [
        {
            label: 'Nama Periode',
            name: 'nm_periode',
            placeholder: 'Nama Periode',
            required: true,
        },
        {
            label: 'Tanggal Mulai',
            name: 'tgl_mulai',
            type: 'date',
            required: true,
        },
        {
            label: 'Tanggal Berakhir',
            name: 'tgl_akhir',
            type: 'date',
            required: true,
        },
    ];

    return (
        <>
            <Head title="Periode Akademik" />
            <div className="flex h-full flex-1 flex-col gap-4 overflow-x-auto rounded-xl p-4">
                <div className="flex items-center justify-between">
                    <Heading
                        title="Periode Akademik"
                        description="Kelola data tahun akademik."
                    />
                    <DialogCreate
                        form={form}
                        title="Periode Akademik"
                        actionUrl={store().url}
                    />
                </div>
                <Card>
                    <CardHeader>
                        <CardTitle>Daftar Periode Akademik</CardTitle>
                        <CardDescription>
                            Informasi periode serta status akademik yang telah
                            terdaftar.
                        </CardDescription>
                    </CardHeader>
                    <CardContent>
                        <Table>
                            <TableHeader>
                                <TableRow>
                                    <TableHead>No.</TableHead>
                                    <TableHead>Nama Periode</TableHead>
                                    <TableHead>Tanggal Mulai</TableHead>
                                    <TableHead>Tanggal Akhir</TableHead>
                                    <TableHead>Status</TableHead>
                                    <TableHead>Aksi</TableHead>
                                </TableRow>
                            </TableHeader>
                            <TableBody>
                                {datas.data.length > 0 ? (
                                    datas.data.map((item, index) => {
                                        const sekarang = new Date().getTime();

                                        const tanggalMulai = new Date(
                                            item.tgl_mulai,
                                        ).getTime();
                                        const tanggalAkhir = new Date(
                                            item.tgl_akhir,
                                        ).getTime();

                                        const statusAktif =
                                            tanggalMulai <= sekarang &&
                                            sekarang <= tanggalAkhir;

                                        return (
                                            <TableRow key={item.id}>
                                                <TableCell>
                                                    {index + 1}
                                                </TableCell>
                                                <TableCell>
                                                    {item.nm_periode}
                                                </TableCell>
                                                <TableCell>
                                                    {formatTanggal(
                                                        item.tgl_mulai,
                                                    )}
                                                </TableCell>
                                                <TableCell>
                                                    {formatTanggal(
                                                        item.tgl_akhir,
                                                    )}
                                                </TableCell>
                                                <TableCell>
                                                    <span
                                                        className={
                                                            statusAktif
                                                                ? 'font-medium text-green-500'
                                                                : 'font-medium text-red-500'
                                                        }
                                                    >
                                                        {statusAktif
                                                            ? 'Aktif'
                                                            : 'Nonaktif'}
                                                    </span>
                                                </TableCell>
                                                <TableCell className="flex gap-3">
                                                    <DialogEdit
                                                        title="Periode Akademik"
                                                        initialData={item}
                                                        form={form}
                                                        actionUrl={
                                                            update({
                                                                periode_akademik:
                                                                    item.id,
                                                            }).url
                                                        }
                                                    />
                                                    <DialogDelete
                                                        title="Periode Akademik"
                                                        actionUrl={
                                                            destroy({
                                                                periode_akademik:
                                                                    item.id,
                                                            }).url
                                                        }
                                                    />
                                                </TableCell>
                                            </TableRow>
                                        );
                                    })
                                ) : (
                                    <TableRow>
                                        <TableCell
                                            colSpan={6}
                                            className="h-48 text-center"
                                        >
                                            <div className="flex flex-col items-center justify-center gap-2">
                                                <div className="rounded-full bg-muted p-3">
                                                    <CalendarRange className="h-6 w-6 text-muted-foreground" />
                                                </div>
                                                <p className="font-medium">
                                                    Belum ada data periode
                                                    akademik
                                                </p>
                                                <p className="text-sm text-muted-foreground">
                                                    Silakan tambahkan periode
                                                    akademik baru.
                                                </p>
                                            </div>
                                        </TableCell>
                                    </TableRow>
                                )}
                            </TableBody>
                        </Table>
                    </CardContent>
                </Card>
            </div>
        </>
    );
}

PeriodeAkademik.layout = {
    breadcrumbs: [
        {
            title: 'Periode Akademik',
        },
    ],
};
