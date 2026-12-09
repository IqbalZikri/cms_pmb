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
import { destroy, store, update } from '@/routes/admin/brosur';
import { Brosur } from '@/types/brosur';
import { Head } from '@inertiajs/react';

interface Props {
    brosur: PaginatedData<Brosur>;
}

export default function Index({ brosur }: Props) {
    const form: FormFieldConfig[] = [
        {
            label: 'Nama Brosur',
            name: 'nm_brosur',
            required: true,
            placeholder: 'Nama Brosur',
        },
        {
            label: 'Singkatan',
            name: 'singkatan',
            placeholder: 'singkatan',
        },
        {
            label: 'Gambar',
            name: 'gambar',
            type: 'file',
        },
        {
            label: 'File Brosur',
            name: 'file',
            type: 'file',
            required: true,
        },
    ];

    return (
        <>
            <Head title="Brosur" />
            <div className="flex h-full flex-1 flex-col gap-4 overflow-x-auto rounded-xl p-4">
                <div className="flex flex-wrap justify-between">
                    <Heading
                        title="Brosur"
                        description="Kumpulan data brosur"
                    />
                    <DialogCreate
                        form={form}
                        actionUrl={store().url}
                        title="Brosur"
                    />
                </div>

                <Card>
                    <CardHeader>
                        <CardTitle>Tabel Data Brosur</CardTitle>
                        <CardDescription>Kumpulan data brosur</CardDescription>
                    </CardHeader>
                    <CardContent>
                        <Table>
                            <TableHeader>
                                <TableRow>
                                    <TableHead>No.</TableHead>
                                    <TableHead>Nama Brosur</TableHead>
                                    <TableHead>Gambar</TableHead>
                                    <TableHead>File</TableHead>
                                    <TableHead>Aksi</TableHead>
                                </TableRow>
                            </TableHeader>
                            <TableBody>
                                {brosur.data.length === 0 ? (
                                    <TableRow>
                                        <TableCell
                                            colSpan={5}
                                            className="text-center"
                                        >
                                            Belum ada data brosur.
                                        </TableCell>
                                    </TableRow>
                                ) : (
                                    <>
                                        {brosur.data.map((item, index) => (
                                            <TableRow key={item.id}>
                                                <TableCell>
                                                    {index + 1}
                                                </TableCell>
                                                <TableCell>
                                                    {item.nm_brosur}
                                                </TableCell>
                                                <TableCell>
                                                    <img
                                                        src={`/storage/${item.gambar}`}
                                                        alt={item.nm_brosur}
                                                        className="h-24"
                                                    />
                                                </TableCell>
                                                <TableCell>
                                                    <a
                                                        href={`/storage/${item.file}`}
                                                        target="_blank"
                                                        rel="noopener noreferrer"
                                                        className="font-semibold text-[#0f7134] underline hover:text-[#0c5c2b]"
                                                    >
                                                        Lihat file
                                                    </a>
                                                </TableCell>
                                                <TableCell>
                                                    <div className="flex flex-wrap gap-3">
                                                        <DialogEdit
                                                            form={form}
                                                            actionUrl={
                                                                update({
                                                                    brosur: item.id,
                                                                }).url
                                                            }
                                                            initialData={item}
                                                            title="Brosur"
                                                        />
                                                        <DialogDelete
                                                            actionUrl={
                                                                destroy({
                                                                    brosur: item.id,
                                                                }).url
                                                            }
                                                            title="Brosur"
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

Index.layout = {
    breadcrumbs: [
        {
            title: 'Brosur',
        },
    ],
};
