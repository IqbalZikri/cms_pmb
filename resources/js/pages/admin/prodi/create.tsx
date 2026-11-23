import Heading from '@/components/heading';
import { Fakultas } from '@/types/fakultas';
import { Head } from '@inertiajs/react';
import FormProdi from './form';

export default function Create({ fakultas }: { fakultas: Fakultas[] }) {
    return (
        <>
            <Head title="Tambah Prodi" />

            <div className="flex h-full flex-1 flex-col gap-4 overflow-x-auto rounded-xl p-4">
                <Heading
                    title="Tambah Data Prodi"
                    description="Isi form dibawah ini untuk menambahkan prodi baru"
                />

                <FormProdi fakultas={fakultas} />
            </div>
        </>
    );
}
