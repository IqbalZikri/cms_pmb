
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
import { index } from '@/routes/admin/beasiswa';
import { Beasiswa } from '@/types/beasiswa';
import { Head, Link } from '@inertiajs/react';
import { ArrowLeft } from 'lucide-react';

interface ShowProps {
    beasiswa: Beasiswa;
}

export default function Show({ beasiswa }: ShowProps) {
    return (
        <>
            <Head title={`Detail ${beasiswa.nm_beasiswa}`} />

            <div className="flex h-full flex-1 flex-col gap-4 overflow-x-auto rounded-xl p-4">
                <Heading
                    title="Detail Beasiswa"
                    description="Informasi lengkap mengenai program beasiswa."
                />

                <Card>
                    <CardHeader>
                        <CardTitle>Informasi Beasiswa</CardTitle>
                        <CardDescription>
                            Berikut merupakan detail program beasiswa yang
                            telah terdaftar.
                        </CardDescription>
                    </CardHeader>

                    <CardContent>
                        <FieldGroup>
                            <Field>
                                <Label htmlFor="nm_beasiswa">
                                    Nama Beasiswa
                                </Label>
                                <Input
                                    id="nm_beasiswa"
                                    value={beasiswa.nm_beasiswa}
                                    readOnly
                                />
                            </Field>

                            <Field>
                                <Label htmlFor="nm_kategori">
                                    Nama Kategori
                                </Label>
                                <Input
                                    id="nm_kategori"
                                    value={beasiswa.nm_kategori}
                                    readOnly
                                />
                            </Field>

                            <Field>
                                <Label htmlFor="deskripsi">
                                    Deskripsi
                                </Label>

                                <RichTextEditor
                                    value={beasiswa.deskripsi}
                                    onChange={() => {}}
                                    editable={false}
                                />
                            </Field>
                        </FieldGroup>
                    </CardContent>

                    <CardFooter>
                        <Link href={index().url} viewTransition>
                            <Button variant="secondary">
                                <ArrowLeft />
                                Kembali
                            </Button>
                        </Link>
                    </CardFooter>
                </Card>
            </div>
        </>
    );
}

Show.layout = {
    breadcrumbs: [
        {
            title: 'Beasiswa',
        },
        {
            title: 'Detail',
        },
    ],
};
