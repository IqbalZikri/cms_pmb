import Heading from '@/components/heading';
import RichTextEditor from '@/components/rich-text-editor';
import { Button } from '@/components/ui/button';
import {
    Card,
    CardContent,
    CardDescription,
    CardFooter,
    CardHeader,
    CardTitle,
} from '@/components/ui/card';
import { Field, FieldGroup, FieldLabel } from '@/components/ui/field';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { RadioGroup, RadioGroupItem } from '@/components/ui/radio-group';
import { index, store } from '@/routes/admin/jalur-pendaftaran';
import { Head, Link, router, useForm } from '@inertiajs/react';
import { ArrowLeft } from 'lucide-react';
import { FormEvent } from 'react';

export default function Create() {
    const { data, setData, post, errors } = useForm<{
        nm_jalur_pendaftaran: string;
        gambar: File | null;
        ketentuan_umum: string;
        jadwal_pelaksanaan: string;
        prosedur_pendaftaran: string;
        ketentuan_seleksi: string;
        ketentuan_pembiayaan: string;
        status: string;
    }>({
        nm_jalur_pendaftaran: '',
        gambar: null,
        ketentuan_umum: '',
        jadwal_pelaksanaan: '',
        prosedur_pendaftaran: '',
        ketentuan_seleksi: '',
        ketentuan_pembiayaan: '',
        status: '',
    });

    const submit = (e: FormEvent) => {
        e.preventDefault();
        post(store().url);
    };

    return (
        <>
            <Head title="Tambah Jalur Pendaftaran" />
            <div className="flex h-full flex-1 flex-col gap-4 overflow-x-auto rounded-xl p-4">
                <Heading
                    title="Tambah Jalur Pendaftaran Baru"
                    description="Isi Form ini untuk menambahkan jalur pendaftaran"
                />
                <form onSubmit={submit}>
                    <Card>
                        <CardHeader>
                            <CardTitle>Tambah Jalur Pendaftaran</CardTitle>
                            <CardDescription>
                                Isi Form ini untuk menambahkan jalur pendaftaran
                            </CardDescription>
                        </CardHeader>
                        <CardContent>
                            <FieldGroup>
                                <Field>
                                    <Label htmlFor="nm_jalur_pendaftaran">
                                        Nama Jalur Pendaftaran
                                    </Label>
                                    <Input
                                        value={data.nm_jalur_pendaftaran}
                                        onChange={(e) =>
                                            setData(
                                                'nm_jalur_pendaftaran',
                                                e.target.value,
                                            )
                                        }
                                        placeholder="Nama Jalur Pendaftaran"

                                        aria-invalid={
                                            !!errors.nm_jalur_pendaftaran
                                        }
                                    />
                                    {errors.nm_jalur_pendaftaran && (
                                        <small className="text-red-500">
                                            {errors.nm_jalur_pendaftaran}
                                        </small>
                                    )}
                                </Field>
                                <Field>
                                    <Label htmlFor="gambar">Gambar</Label>
                                    <Input
                                        id="gambar"
                                        type="file"
                                        aria-invalid={!!errors.gambar}
                                        onChange={(e) =>
                                            setData(
                                                'gambar',
                                                e.target.files?.[0] ?? null,
                                            )
                                        }
                                    />
                                    {errors.gambar && (
                                        <small className="text-red-500">
                                            {errors.gambar}
                                        </small>
                                    )}
                                </Field>
                                <Field>
                                    <Label htmlFor="ketentuan_umum">
                                        Ketentuan Umum
                                    </Label>
                                    <RichTextEditor
                                        value={data.ketentuan_umum}
                                        onChange={(value) =>
                                            setData('ketentuan_umum', value)
                                        }
                                        placeholder="Ketentuan Umum"
                                    />
                                </Field>
                                <Field>
                                    <Label htmlFor="jadwal_pelaksanaan">
                                        Jadwal Pelaksanaan
                                    </Label>
                                    <RichTextEditor
                                        value={data.jadwal_pelaksanaan}
                                        onChange={(value) =>
                                            setData('jadwal_pelaksanaan', value)
                                        }
                                        placeholder="Jadwal Pelaksanaan"
                                    />
                                </Field>
                                <Field>
                                    <Label>Prosedur Pendaftaran</Label>
                                    <RichTextEditor
                                        value={data.prosedur_pendaftaran}
                                        onChange={(value) =>
                                            setData(
                                                'prosedur_pendaftaran',
                                                value,
                                            )
                                        }
                                        placeholder="Prosedur Pendaftaran"
                                    />
                                </Field>
                                <Field>
                                    <Label>Ketentuan Seleksi</Label>
                                    <RichTextEditor
                                        value={data.ketentuan_seleksi}
                                        onChange={(value) =>
                                            setData('ketentuan_seleksi', value)
                                        }
                                        placeholder="Ketentuan Seleksi"
                                    />
                                </Field>
                                <Field>
                                    <Label>Ketentuan Pembiayaan</Label>
                                    <RichTextEditor
                                        value={data.ketentuan_pembiayaan}
                                        onChange={(value) =>
                                            setData(
                                                'ketentuan_pembiayaan',
                                                value,
                                            )
                                        }
                                        placeholder="Ketentuan Pembiayaan"
                                    />
                                </Field>
                                <Field>
                                    <Label>Status</Label>
                                    <RadioGroup
                                        value={data.status}
                                        onValueChange={(value) =>
                                            setData('status', value)
                                        }
                                    >
                                        <div className="flex flex-col gap-2">
                                            <div className="flex items-center gap-2">
                                                <RadioGroupItem
                                                    value="Aktif"
                                                    id="status-aktif"
                                                />
                                                <FieldLabel
                                                    htmlFor="status-aktif"
                                                    className="font-normal"
                                                >
                                                    Aktif
                                                </FieldLabel>
                                            </div>
                                            <div className="flex items-center gap-2">
                                                <RadioGroupItem
                                                    value="Nonaktif"
                                                    id="status-nonaktif"
                                                />
                                                <FieldLabel
                                                    htmlFor="status-nonaktif"
                                                    className="font-normal"
                                                >
                                                    Nonaktif
                                                </FieldLabel>
                                            </div>
                                        </div>
                                    </RadioGroup>
                                    {errors.status && (
                                        <small className="text-red-500">
                                            {errors.status}
                                        </small>
                                    )}
                                </Field>
                            </FieldGroup>
                        </CardContent>
                        <CardFooter className="flex justify-end gap-3">
                            <Link href={index()}>
                                <Button type="button" variant={'secondary'}>
                                    <ArrowLeft />
                                    Kembali
                                </Button>
                            </Link>
                            <Button type="submit">Submit</Button>
                        </CardFooter>
                    </Card>
                </form>
            </div>
        </>
    );
}

Create.layout = {
    breadcrumbs: [
        {
            title: 'Jalur Pendaftaran',
            href: index()
        },
        {
            title: 'Tambah Jalur Pendaftaran',
        },
    ],
};
