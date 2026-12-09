import Heading from '@/components/heading';
import { Button } from '@/components/ui/button';
import { formatTanggal } from '@/lib/utils';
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
import { Pencil, Plus } from 'lucide-react';

interface Props {
    data: PaginatedData<WaktuPendaftaran>;
}

export default function Index({ data }: Props) {
    return (
        <>
            <Head title="Waktu Pendaftaran" />
            <div className="flex h-full flex-1 flex-col gap-4 overflow-x-auto rounded-xl p-4">
                <div className="flex justify-between">
                    <Heading
                        title="Waktu Pendaftaran"
                        description="Sesuaikan waktu pendaftaran penerimaan mahasiswa baru"
                    />
                    <Link href={waktuPendaftaran.create()} viewTransition>
                        <Button>
                            <Plus />
                            Tambah Waktu Pendaftaran
                        </Button>
                    </Link>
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
                                                        {formatTanggal(
                                                            item.tanggal_mulai_tes,
                                                        )}{' '}
                                                        -{' '}
                                                        {formatTanggal(
                                                            item.tanggal_berakhir_tes,
                                                        )}
                                                    </TableCell>
                                                    <TableCell>
                                                        {formatTanggal(
                                                            item.tanggal_mulai_rapor,
                                                        )}{' '}
                                                        -{' '}
                                                        {formatTanggal(
                                                            item.tanggal_berakhir_rapor,
                                                        )}
                                                    </TableCell>
                                                    <TableCell>
                                                        {formatTanggal(
                                                            item.tanggal_mulai_pindahan,
                                                        )}{' '}
                                                        -{' '}
                                                        {formatTanggal(
                                                            item.tanggal_berakhir_pindahan,
                                                        )}
                                                    </TableCell>
                                                    <TableCell>
                                                        {formatTanggal(
                                                            item.tanggal_mulai_beasiswa,
                                                        )}{' '}
                                                        -{' '}
                                                        {formatTanggal(
                                                            item.tanggal_berakhir_beasiswa,
                                                        )}
                                                    </TableCell>
                                                    <TableCell>
                                                        {formatTanggal(
                                                            item.tanggal_mulai_rpl_tk,
                                                        )}{' '}
                                                        -{' '}
                                                        {formatTanggal(
                                                            item.tanggal_berakhir_rpl_tk,
                                                        )}
                                                    </TableCell>
                                                    <TableCell>
                                                        {formatTanggal(
                                                            item.tanggal_mulai_rpl_pk,
                                                        )}{' '}
                                                        -{' '}
                                                        {formatTanggal(
                                                            item.tanggal_berakhir_rpl_pk,
                                                        )}
                                                    </TableCell>
                                                    <TableCell>
                                                        <div className="flex gap-3">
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
