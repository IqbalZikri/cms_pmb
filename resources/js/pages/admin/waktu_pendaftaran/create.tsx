import Heading from '@/components/heading';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Form, Head } from '@inertiajs/react';

export default function Create() {
    return (
        <>
            <Head title="Tambah Waktu Pendaftaran" />
            <div className="flex h-full flex-1 flex-col gap-4 overflow-x-auto rounded-xl p-4">
                <Heading
                    title="Waktu Pendaftaran"
                    description="Tambah Waktu Pendaftaran"
                />
                <Card>
                    <CardHeader>
                        <CardTitle>Tambah Waktu Pendaftaran</CardTitle>
                        <CardDescription>Isi form dibawah ini untuk menambahkan waktu pendaftaran</CardDescription>
                    </CardHeader>
                    <CardContent>
                    </CardContent>
                </Card>
            </div>
        </>
    );
}
