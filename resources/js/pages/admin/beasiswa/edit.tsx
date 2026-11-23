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
import { Field, FieldGroup } from '@/components/ui/field';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { index, store, update } from '@/routes/admin/beasiswa';
import { Beasiswa } from '@/types/beasiswa';
import { Form, Head, Link, useForm } from '@inertiajs/react';
import { ArrowLeft } from 'lucide-react';
import { FormEventHandler } from 'react';

export default function Edit({ beasiswa }: { beasiswa: Beasiswa }) {
    const { data, setData, put, processing, errors } = useForm({
        nm_beasiswa: beasiswa.nm_beasiswa ?? '',
        nm_kategori: beasiswa.nm_kategori ?? '',
        deskripsi: beasiswa.deskripsi ?? '',
    });

    const submit: FormEventHandler = (e) => {
        e.preventDefault();
        put(update(beasiswa.id).url);
    };

    return (
        <>
            <Head title="Tambah beasiswa" />
            <div className="flex h-full flex-1 flex-col gap-4 overflow-x-auto rounded-xl p-4">
                <Heading
                    title="Tambah Beasiswa"
                    description="Lengkapi informasi untuk menambahkan program beasiswa baru."
                />

                <form onSubmit={submit}>
                    <Card>
                        <CardHeader>
                            <CardTitle>Informasi Beasiswa</CardTitle>
                            <CardDescription>
                                Masukkan detail program, persyaratan, dan
                                ketentuan beasiswa.
                            </CardDescription>
                        </CardHeader>
                        <CardContent>
                            <FieldGroup>
                                <Field>
                                    <Label htmlFor="nm_beasiswa">
                                        Nama Beasiswa
                                    </Label>
                                    <Input
                                        name="nm_beasiswa"
                                        value={data.nm_beasiswa}
                                        onChange={(e) =>
                                            setData(
                                                'nm_beasiswa',
                                                e.target.value,
                                            )
                                        }
                                        placeholder="Contoh: Beasiswa Insan Berprestasi"
                                        aria-invalid={!!errors.nm_beasiswa}
                                    />
                                    {errors.nm_beasiswa && (
                                        <small className="text-red-500">
                                            {errors.nm_beasiswa}
                                        </small>
                                    )}
                                </Field>
                                <Field>
                                    <Label htmlFor="nm_kategori">
                                        Nama Kategori
                                    </Label>
                                    <Input
                                        name="nm_kategori"
                                        value={data.nm_kategori}
                                        onChange={(e) =>
                                            setData(
                                                'nm_kategori',
                                                e.target.value,
                                            )
                                        }
                                        placeholder="Contoh: Presatasi Non akademi"
                                        aria-invalid={!!errors.nm_kategori}
                                    />
                                    {errors.nm_kategori && (
                                        <small className="text-red-500">
                                            {errors.nm_kategori}
                                        </small>
                                    )}
                                </Field>
                                <Field>
                                    <Label htmlFor="deskripsi">Deskripsi</Label>
                                    <RichTextEditor
                                        value={data.deskripsi}
                                        onChange={(value) =>
                                            setData('deskripsi', value)
                                        }
                                    />
                                    {errors.deskripsi && (
                                        <small className="text-red-500">
                                            {errors.deskripsi}
                                        </small>
                                    )}
                                </Field>
                            </FieldGroup>
                        </CardContent>
                        <CardFooter className="flex gap-3">
                            <Link href={index().url} viewTransition>
                                <Button variant={'secondary'}>
                                    <ArrowLeft />
                                    Kembali
                                </Button>
                            </Link>
                            <Button type="submit" disabled={processing}>
                                {processing ? 'Menyimpan' : 'Simpan'}
                            </Button>
                        </CardFooter>
                    </Card>
                </form>
            </div>
        </>
    );
}

Edit.layout = {
    breadcrumbs: [
        {
            title: 'Beasiswa',
            href: index()
        },
        {
            title: 'Edit',
        },
    ],
};
