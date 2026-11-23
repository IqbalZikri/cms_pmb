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
import programAkademik, {
    destroy,
    index,
    store,
    update,
} from '@/routes/admin/program-akademik';
import { ProgramAkademik as ProgramAkademikTypes } from '@/types/program-akademik';
import { Head } from '@inertiajs/react';
import { Bookmark } from 'lucide-react';

interface Props {
    datas: PaginatedData<ProgramAkademikTypes>;
}

export default function ProgramAkademik({ datas }: Props) {
    const form: FormFieldConfig[] = [
        {
            label: 'Nama Program',
            name: 'nm_program',
            placeholder: 'Nama Program',
            required: true,
        },
        {
            label: 'Gambar Program',
            name: 'gambar',
            type: 'file',
            required: true,
        },
        {
            label: 'Status',
            name: 'status',
            type: 'radio',
            required: true,
            options: [
                { label: 'Aktif', value: 'Aktif' },
                { label: 'Nonaktif', value: 'Nonaktif' },
            ],
        },
    ];

    return (
        <>
            <Head title="Program Akademik" />
            <div className="flex h-full flex-1 flex-col gap-4 overflow-x-auto rounded-xl p-4">
                <div className="flex justify-between">
                    <Heading
                        title="Program Akademik"
                        description="Atur program akademik"
                    />
                    <DialogCreate
                        form={form}
                        actionUrl={store().url}
                        title="Program Akademik"
                    />
                </div>

                <Card className="border-none">
                    <CardHeader className="border-b">
                        <CardTitle>Tabel Program Akademik</CardTitle>
                        <CardDescription>
                            Kumpulan data program akademik
                        </CardDescription>
                    </CardHeader>
                    <CardContent>
                        <Table>
                            <TableHeader>
                                <TableRow>
                                    <TableHead>No.</TableHead>
                                    <TableHead>Nama Program Akademik</TableHead>
                                    <TableHead>Gambar</TableHead>
                                    <TableHead>Aksi</TableHead>
                                </TableRow>
                            </TableHeader>
                            <TableBody>
                                {datas.data.length === 0 ? (
                                    <TableRow>
                                        <TableCell
                                            colSpan={5}
                                            className="h-48 text-center"
                                        >
                                            <div className="flex flex-col items-center justify-center gap-2">
                                                <div className="rounded-full bg-muted p-3">
                                                    <Bookmark className="h-6 w-6 text-muted-foreground" />
                                                </div>
                                                <p className="font-medium">
                                                    Belum ada program akademik
                                                </p>
                                                <p className="text-sm text-muted-foreground">
                                                    Silakan tambahkan program
                                                    akademik baru.
                                                </p>
                                            </div>
                                        </TableCell>
                                    </TableRow>
                                ) : (
                                    <>
                                        {datas.data.map((item, index) => (
                                            <TableRow key={index}>
                                                <TableCell>
                                                    {index + 1}
                                                </TableCell>
                                                <TableCell>
                                                    {item.nm_program}
                                                </TableCell>
                                                <TableCell>
                                                    <img
                                                        src={`/storage/${item.gambar}`}
                                                        alt={item.nm_program}
                                                        className="w-24"
                                                    />
                                                </TableCell>
                                                <TableCell>
                                                    <span
                                                        className={`inline-flex items-center gap-1.5 rounded-full px-3 py-1 text-xs font-medium ${
                                                            item.status ===
                                                            'Aktif'
                                                                ? 'bg-green-100 text-green-700 dark:bg-green-950 dark:text-green-400'
                                                                : 'bg-red-100 text-red-700 dark:bg-red-950 dark:text-red-400'
                                                        }`}
                                                    >
                                                        <span
                                                            className={`h-1.5 w-1.5 rounded-full ${
                                                                item.status ===
                                                                'Aktif'
                                                                    ? 'bg-green-600'
                                                                    : 'bg-red-600'
                                                            }`}
                                                        />
                                                        {item.status}
                                                    </span>
                                                </TableCell>
                                                <TableCell>
                                                    <div className="flex gap-3">
                                                        <DialogEdit
                                                            title="Program Akademik"
                                                            form={form}
                                                            initialData={item}
                                                            actionUrl={
                                                                update({
                                                                    program_akademik:
                                                                        item.id,
                                                                }).url
                                                            }
                                                        />
                                                        <DialogDelete
                                                            title="Program Akademik"
                                                            actionUrl={
                                                                destroy({
                                                                    program_akademik:
                                                                        item.id,
                                                                }).url
                                                            }
                                                        />
                                                    </div>
                                                </TableCell>
                                            </TableRow>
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

ProgramAkademik.layout = {
    breadcrumbs: [
        {
            title: 'Program Akademiik',
        },
    ],
};
