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
import { RadioGroup, RadioGroupItem } from '@/components/ui/radio-group';
import {
    Select,
    SelectContent,
    SelectGroup,
    SelectItem,
    SelectTrigger,
    SelectValue,
} from '@/components/ui/select';
import { index, store } from '@/routes/admin/prodi';
import { Fakultas } from '@/types/fakultas';
import { Form, Link } from '@inertiajs/react';
import { ArrowLeft } from 'lucide-react';

interface Props {
    fakultas: Fakultas[];
}

export default function FormProdi({ fakultas }: Props) {
    const pilihanJenjang = ['Profesi', 'S1', 'S2', 'S3'];
    const pilihanAkreditasi = ['Baik', 'Baik Sekali', 'Unggul'];
    return (
        <>
            <Form action={store().url} method="post">
                {({ errors, processing }) => (
                    <Card>
                        <CardHeader>
                            <CardTitle>Tambah data program studi</CardTitle>
                            <CardDescription>
                                Isi form dibawah ini untuk menambahkan data
                                prodi
                            </CardDescription>
                        </CardHeader>
                        <CardContent>
                            <FieldGroup>
                                <Field>
                                    <Label>Fakultas</Label>
                                    <Select name="fakultas_id">
                                        <SelectTrigger className="w-[180px]">
                                            <SelectValue placeholder="Pilih Fakultas" />
                                        </SelectTrigger>
                                        <SelectContent>
                                            <SelectGroup>
                                                {fakultas.map((item) => (
                                                    <SelectItem
                                                        key={item.id}
                                                        value={String(item.id)}
                                                    >
                                                        {item.nm_fakultas}
                                                    </SelectItem>
                                                ))}
                                            </SelectGroup>
                                        </SelectContent>
                                    </Select>
                                    {errors.fakultas_id && (
                                        <small className="text-red-500">
                                            {errors.fakultas_id}
                                        </small>
                                    )}
                                </Field>
                                <Field>
                                    <Label>Nama Prodi</Label>
                                    <Input
                                        name="nm_prodi"
                                        placeholder="Nama Prodi"
                                        required
                                    />
                                    {errors.nm_prodi && (
                                        <small className="text-red-500">
                                            {errors.nm_prodi}
                                        </small>
                                    )}
                                </Field>
                                <Field>
                                    <Label>Jenjang</Label>
                                    <Select name="jenjang">
                                        <SelectTrigger>
                                            <SelectValue placeholder="Pilih Jenjang" />
                                        </SelectTrigger>
                                        <SelectContent>
                                            <SelectGroup>
                                                {pilihanJenjang.map(
                                                    (item, index) => (
                                                        <SelectItem
                                                            key={index}
                                                            value={item}
                                                        >
                                                            {item}
                                                        </SelectItem>
                                                    ),
                                                )}
                                            </SelectGroup>
                                        </SelectContent>
                                    </Select>
                                    {errors.jenjang && (
                                        <small className="text-red-500">
                                            {errors.jenjang}
                                        </small>
                                    )}
                                </Field>
                                <Field>
                                    <Label>Akreditasi</Label>
                                    <Select name="akreditasi">
                                        <SelectTrigger>
                                            <SelectValue placeholder="Pilih Akreditasi" />
                                        </SelectTrigger>
                                        <SelectContent>
                                            <SelectGroup>
                                                {pilihanAkreditasi.map(
                                                    (item, index) => (
                                                        <SelectItem
                                                            key={index}
                                                            value={item}
                                                        >
                                                            {item}
                                                        </SelectItem>
                                                    ),
                                                )}
                                            </SelectGroup>
                                        </SelectContent>
                                    </Select>
                                    {errors.akreditasi && (
                                        <small className="text-red-500">
                                            {errors.akreditasi}
                                        </small>
                                    )}
                                </Field>
                                <h2>Jalur Masuk</h2>
                                <Field>
                                    <Label>Tersedia Reguler</Label>
                                    <RadioGroup
                                        className="flex"
                                        name="tersedia_reguler"
                                    >
                                        <div className="flex items-center gap-3">
                                            <RadioGroupItem
                                                value={String(1)}
                                                id="tersedia"
                                            />
                                            <Label htmlFor="tersedia">
                                                Tersedia
                                            </Label>
                                        </div>
                                        <div className="flex items-center gap-3">
                                            <RadioGroupItem
                                                value={String(0)}
                                                id="tidak"
                                            />
                                            <Label htmlFor="tidak">Tidak</Label>
                                        </div>
                                    </RadioGroup>
                                    {errors.tersedia_reguler && (
                                        <small className="text-red-500">
                                            {errors.tersedia_reguler}
                                        </small>
                                    )}
                                </Field>
                                <Field>
                                    <Label>Tersedia RPL</Label>
                                    <RadioGroup
                                        className="flex"
                                        name="tersedia_rpl"
                                    >
                                        <div className="flex items-center gap-3">
                                            <RadioGroupItem
                                                value={String(1)}
                                                id="tersedia_rpl"
                                            />
                                            <Label htmlFor="tersedia_rpl">
                                                Tersedia
                                            </Label>
                                        </div>
                                        <div className="flex items-center gap-3">
                                            <RadioGroupItem
                                                value={String(0)}
                                                id="tidak_rpl"
                                            />
                                            <Label htmlFor="tidak_rpl">
                                                Tidak
                                            </Label>
                                        </div>
                                    </RadioGroup>
                                    {errors.tersedia_rpl && (
                                        <small className="text-red-500">
                                            {errors.tersedia_rpl}
                                        </small>
                                    )}
                                </Field>
                                <hr />
                                <h2>Jenis Kelas</h2>
                                <Field>
                                    <Label>Tersedia Reguler </Label>
                                    <RadioGroup
                                        className="flex"
                                        name="tersedia_reguler"
                                    >
                                        <div className="flex items-center gap-3">
                                            <RadioGroupItem
                                                value={String(1)}
                                                id="tersedia"
                                            />
                                            <Label htmlFor="tersedia">
                                                Tersedia
                                            </Label>
                                        </div>
                                        <div className="flex items-center gap-3">
                                            <RadioGroupItem
                                                value={String(0)}
                                                id="tidak"
                                            />
                                            <Label htmlFor="tidak">Tidak</Label>
                                        </div>
                                    </RadioGroup>
                                    {errors.tersedia_reguler && (
                                        <small className="text-red-500">
                                            {errors.tersedia_reguler}
                                        </small>
                                    )}
                                </Field>
                                <Field>
                                    <Label>Tersedia Hybrid</Label>
                                    <RadioGroup
                                        className="flex"
                                        name="tersedia_rpl"
                                    >
                                        <div className="flex items-center gap-3">
                                            <RadioGroupItem
                                                value={String(1)}
                                                id="tersedia_rpl"
                                            />
                                            <Label htmlFor="tersedia_rpl">
                                                Tersedia
                                            </Label>
                                        </div>
                                        <div className="flex items-center gap-3">
                                            <RadioGroupItem
                                                value={String(0)}
                                                id="tidak_rpl"
                                            />
                                            <Label htmlFor="tidak_rpl">
                                                Tidak
                                            </Label>
                                        </div>
                                    </RadioGroup>
                                    {errors.tersedia_rpl && (
                                        <small className="text-red-500">
                                            {errors.tersedia_rpl}
                                        </small>
                                    )}
                                </Field>
                            </FieldGroup>
                        </CardContent>
                        <CardFooter className="flex justify-end gap-3">
                            <Link href={index()} viewTransition>
                                <Button variant={'outline'}>
                                    <ArrowLeft />
                                    Kembali
                                </Button>
                            </Link>
                            <Button type="submit">Simpan</Button>
                        </CardFooter>
                    </Card>
                )}
            </Form>
        </>
    );
}
