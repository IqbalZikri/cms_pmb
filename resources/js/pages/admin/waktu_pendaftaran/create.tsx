import Heading from '@/components/heading';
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
import {
    Select,
    SelectContent,
    SelectGroup,
    SelectItem,
    SelectTrigger,
    SelectValue,
} from '@/components/ui/select';
import waktuPendaftaran from '@/routes/admin/waktu-pendaftaran';
import { Form, Head, Link } from '@inertiajs/react';
import {
    ArrowLeft,
    CalendarDays,
    CheckCircle2,
    GraduationCap,
    Award,
    BookOpen,
    ArrowRightLeft,
    ClipboardList,
    BriefcaseBusiness,
    Save,
} from 'lucide-react';

const jalurPendaftaran = [
    {
        title: 'Jalur Tes',
        description: 'Periode pelaksanaan seleksi melalui tes.',
        icon: ClipboardList,
        start: 'tanggal_mulai_tes',
        end: 'tanggal_berakhir_tes',
    },
    {
        title: 'Jalur Raport',
        description: 'Periode seleksi berdasarkan nilai raport.',
        icon: BookOpen,
        start: 'tanggal_mulai_rapor',
        end: 'tanggal_berakhir_rapor',
    },
    {
        title: 'Jalur Pindahan',
        description: 'Periode penerimaan mahasiswa pindahan.',
        icon: ArrowRightLeft,
        start: 'tanggal_mulai_pindahan',
        end: 'tanggal_berakhir_pindahan',
    },
    {
        title: 'Jalur Beasiswa',
        description: 'Periode pendaftaran program beasiswa.',
        icon: Award,
        start: 'tanggal_mulai_beasiswa',
        end: 'tanggal_berakhir_beasiswa',
    },
    {
        title: 'Jalur RPL-TK',
        description:
            'Periode penerimaan Rekognisi Pembelajaran Lampau Transfer Kredit.',
        icon: GraduationCap,
        start: 'tanggal_mulai_rpl_tk',
        end: 'tanggal_berakhir_rpl_tk',
    },
    {
        title: 'Jalur RPL-PK',
        description:
            'Periode penerimaan Rekognisi Pembelajaran Lampau Perolehan Kredit.',
        icon: BriefcaseBusiness,
        start: 'tanggal_mulai_rpl_pk',
        end: 'tanggal_berakhir_rpl_pk',
    },
];

export default function Create() {
    const jenjang = ['Sarjana', 'Magister', 'Profesi', 'Doktor'];

    return (
        <>
            <Head title="Tambah Waktu Pendaftaran" />

            <div className="flex h-full flex-1 flex-col gap-6 overflow-x-auto rounded-xl p-4">
                <Heading
                    title="Waktu Pendaftaran"
                    description="Kelola periode penerimaan mahasiswa baru berdasarkan jenjang dan jalur pendaftaran."
                />

                <Form action={waktuPendaftaran.store()} method="post">
                    {({ errors, processing }) => (
                        <div className="space-y-6">
                            {/* Informasi Jenjang */}
                            <Card className="overflow-hidden border-border/70 shadow-sm">
                                <div className="h-1 bg-[#14663a]" />

                                <CardHeader className="pb-4">
                                    <div className="flex items-center gap-3">
                                        <div className="flex size-11 items-center justify-center rounded-xl bg-[#14663a]/10 text-[#14663a]">
                                            <GraduationCap className="size-6" />
                                        </div>

                                        <div>
                                            <CardTitle className="text-base">
                                                Informasi Pendaftaran
                                            </CardTitle>
                                            <CardDescription>
                                                Tentukan jenjang pendidikan
                                                untuk periode pendaftaran ini.
                                            </CardDescription>
                                        </div>
                                    </div>
                                </CardHeader>

                                <CardContent>
                                    <FieldGroup>
                                        <Field>
                                            <Label>
                                                Jenjang Pendidikan
                                                <span className="ml-1 text-destructive">
                                                    *
                                                </span>
                                            </Label>

                                            <Select name="jenjang">
                                                <SelectTrigger
                                                    className="h-11"
                                                    aria-invalid={
                                                        !!errors.jenjang
                                                    }
                                                >
                                                    <SelectValue placeholder="Pilih jenjang pendidikan" />
                                                </SelectTrigger>

                                                <SelectContent>
                                                    <SelectGroup>
                                                        {jenjang.map((item) => (
                                                            <SelectItem
                                                                key={item}
                                                                value={item}
                                                            >
                                                                {item}
                                                            </SelectItem>
                                                        ))}
                                                    </SelectGroup>
                                                </SelectContent>
                                            </Select>

                                            {errors.jenjang && (
                                                <p className="text-xs text-destructive">
                                                    {errors.jenjang}
                                                </p>
                                            )}
                                        </Field>
                                    </FieldGroup>
                                </CardContent>
                            </Card>

                            {/* Periode Jalur Pendaftaran */}
                            <div className="space-y-4">
                                <div className="flex flex-col gap-1">
                                    <h2 className="text-lg font-semibold tracking-tight">
                                        Periode Jalur Pendaftaran
                                    </h2>
                                    <p className="text-sm text-muted-foreground">
                                        Atur tanggal pembukaan dan penutupan
                                        untuk setiap jalur pendaftaran.
                                    </p>
                                </div>

                                <div className="grid gap-4 lg:grid-cols-2">
                                    {jalurPendaftaran.map((jalur, index) => {
                                        const Icon = jalur.icon;

                                        return (
                                            <Card
                                                key={jalur.start}
                                                className="border-border/70 shadow-sm transition-all duration-200 hover:border-[#14663a]/40 hover:shadow-md"
                                            >
                                                <CardHeader className="pb-4">
                                                    <div className="flex items-start gap-3">
                                                        <div className="flex size-10 shrink-0 items-center justify-center rounded-xl bg-[#14663a]/10 text-[#14663a]">
                                                            <Icon className="size-5" />
                                                        </div>

                                                        <div className="min-w-0 flex-1">
                                                            <CardTitle className="text-sm font-semibold">
                                                                {jalur.title}
                                                            </CardTitle>

                                                            <CardDescription className="mt-1 text-xs">
                                                                {
                                                                    jalur.description
                                                                }
                                                            </CardDescription>
                                                        </div>

                                                        <span className="rounded-full bg-muted px-2.5 py-1 text-[11px] font-medium text-muted-foreground">
                                                            0{index + 1}
                                                        </span>
                                                    </div>
                                                </CardHeader>

                                                <CardContent>
                                                    <div className="grid gap-4 sm:grid-cols-2">
                                                        <Field>
                                                            <Label
                                                                htmlFor={
                                                                    jalur.start
                                                                }
                                                                className="flex items-center gap-2 text-xs"
                                                            >
                                                                <CalendarDays className="size-3.5 text-[#14663a]" />
                                                                Tanggal Mulai
                                                            </Label>

                                                            <Input
                                                                id={jalur.start}
                                                                name={
                                                                    jalur.start
                                                                }
                                                                type="date"
                                                                className="h-10"
                                                                aria-invalid={
                                                                    !!errors[
                                                                        jalur
                                                                            .start
                                                                    ]
                                                                }
                                                            />

                                                            {errors[
                                                                jalur.start
                                                            ] && (
                                                                <p className="text-xs text-destructive">
                                                                    {
                                                                        errors[
                                                                            jalur
                                                                                .start
                                                                        ]
                                                                    }
                                                                </p>
                                                            )}
                                                        </Field>

                                                        <Field>
                                                            <Label
                                                                htmlFor={
                                                                    jalur.end
                                                                }
                                                                className="flex items-center gap-2 text-xs"
                                                            >
                                                                <CalendarDays className="size-3.5 text-[#bd9a55]" />
                                                                Tanggal Berakhir
                                                            </Label>

                                                            <Input
                                                                id={jalur.end}
                                                                name={jalur.end}
                                                                type="date"
                                                                className="h-10"
                                                                aria-invalid={
                                                                    !!errors[
                                                                        jalur
                                                                            .end
                                                                    ]
                                                                }
                                                            />

                                                            {errors[
                                                                jalur.end
                                                            ] && (
                                                                <p className="text-xs text-destructive">
                                                                    {
                                                                        errors[
                                                                            jalur
                                                                                .end
                                                                        ]
                                                                    }
                                                                </p>
                                                            )}
                                                        </Field>
                                                    </div>
                                                </CardContent>
                                            </Card>
                                        );
                                    })}
                                </div>
                            </div>

                            {/* Informasi */}
                            <div className="flex items-start gap-3 rounded-xl border border-[#bd9a55]/30 bg-[#bd9a55]/5 p-4">
                                <CalendarDays className="mt-0.5 size-5 shrink-0 text-[#bd9a55]" />

                                <div className="space-y-1">
                                    <p className="text-sm font-semibold">
                                        Perhatian
                                    </p>
                                    <p className="text-xs leading-relaxed text-muted-foreground">
                                        Pastikan tanggal mulai dan tanggal
                                        berakhir sudah sesuai dengan jadwal
                                        penerimaan mahasiswa baru. Tanggal
                                        berakhir tidak boleh lebih awal dari
                                        tanggal mulai.
                                    </p>
                                </div>
                            </div>

                            {/* Tombol Aksi */}
                            <div className="flex flex-col-reverse gap-3 border-t pt-5 sm:flex-row sm:justify-between">
                                <Button
                                    variant="outline"
                                    asChild
                                    className="gap-2"
                                >
                                    <Link
                                        href={waktuPendaftaran.index()}
                                        viewTransition
                                    >
                                        <ArrowLeft className="size-4" />
                                        Kembali
                                    </Link>
                                </Button>

                                <Button
                                    type="submit"
                                    disabled={processing}
                                    className="gap-2 bg-[#14663a] text-white hover:bg-[#10532f]"
                                >
                                    <Save className="size-4" />
                                    {processing
                                        ? 'Menyimpan...'
                                        : 'Simpan Waktu Pendaftaran'}
                                </Button>
                            </div>
                        </div>
                    )}
                </Form>
            </div>
        </>
    );
}

Create.layout = {
    breadcrumbs: [
        {
            title: 'Waktu Pendaftaran',
        },
        {
            title: 'Tambah Waktu Pendaftaran',
        },
    ],
};
