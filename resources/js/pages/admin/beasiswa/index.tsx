import Heading from '@/components/heading';
import { Button } from '@/components/ui/button';
import {
    Card,
    CardContent,
    CardDescription,
    CardHeader,
    CardTitle,
} from '@/components/ui/card';
import { DialogDelete } from '@/components/ui/dialog-form';
import {
    Table,
    TableBody,
    TableCell,
    TableHead,
    TableHeader,
    TableRow,
} from '@/components/ui/table';
import { create, destroy, edit, show } from '@/routes/admin/beasiswa';
import { Beasiswa } from '@/types/beasiswa';
import { Head, Link } from '@inertiajs/react';
import { Award, Eye, Pencil, Plus } from 'lucide-react';

interface Props {
    datas: PaginatedData<Beasiswa>;
}

export default function Index({ datas }: Props) {
    return (
        <>
            <Head title="Beasiswa" />
            <div className="flex h-full flex-1 flex-col gap-4 overflow-x-auto rounded-xl p-4">
                <div className="flex justify-between">
                    <Heading
                        title="Beasiswa"
                        description="Kumpulan beasiswa yang terdaftar pada web pmb"
                    />
                    <Button asChild>
                        <Link href={create()} viewTransition>
                            <Plus />
                            Tambah
                        </Link>
                    </Button>
                </div>
                <Card>
                    <CardHeader>
                        <CardTitle>Data Beasiswaa</CardTitle>
                        <CardDescription>
                            Tabel data beasiswa yang terdaftar pada web pmb
                        </CardDescription>
                    </CardHeader>
                    <CardContent>
                        <Table>
                            <TableHeader>
                                <TableRow>
                                    <TableHead>No.</TableHead>
                                    <TableHead>Nama Beasiswa</TableHead>
                                    <TableHead>Aksi</TableHead>
                                </TableRow>
                            </TableHeader>
                            <TableBody>
                                {datas.data.length === 0 ? (
                                    <>
                                        <TableRow>
                                            <TableCell
                                                colSpan={5}
                                                className="h-48 text-center"
                                            >
                                                <div className="flex flex-col items-center justify-center gap-2">
                                                    <div className="rounded-full bg-muted p-3">
                                                        <Award className="h-6 w-6 text-muted-foreground" />
                                                    </div>
                                                    <p className="font-medium">
                                                        Belum ada beasiswa
                                                    </p>
                                                    <p className="text-sm text-muted-foreground">
                                                        Silakan tambahkan
                                                        beasiswa baru.
                                                    </p>
                                                </div>
                                            </TableCell>
                                        </TableRow>
                                    </>
                                ) : (
                                    <>
                                        {datas.data.map((item, index) => (
                                            <TableRow key={index}>
                                                <TableCell>
                                                    {index + 1}
                                                </TableCell>
                                                <TableCell>
                                                    {item.nm_beasiswa}
                                                </TableCell>
                                                <TableCell className="flex gap-3">
                                                    <Button
                                                        variant={'link'}
                                                        asChild
                                                    >
                                                        <Link
                                                            href={show({
                                                                beasiswa:
                                                                    item.id,
                                                            })}
                                                            viewTransition
                                                        >
                                                            <Eye />
                                                        </Link>
                                                    </Button>
                                                    <Button
                                                        variant={'secondary'}
                                                        asChild
                                                    >
                                                        <Link
                                                            href={edit({
                                                                beasiswa:
                                                                    item.id,
                                                            })}
                                                            viewTransition
                                                        >
                                                            <Pencil />
                                                        </Link>
                                                    </Button>
                                                    <DialogDelete
                                                        title="Beasiswa"
                                                        actionUrl={destroy({
                                                            beasiswa: item.id,
                                                        }).url}
                                                    />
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
            title: 'Beasiswa',
        },
    ],
};
