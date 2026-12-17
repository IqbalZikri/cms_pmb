import Heading from '@/components/heading';
import RichTextEditor from '@/components/rich-text-editor';
import { Button } from '@/components/ui/button';
import {
    Card,
    CardContent,
    CardDescription,
    CardHeader,
    CardTitle,
} from '@/components/ui/card';
import { Field, FieldGroup, FieldLabel } from '@/components/ui/field';
import { Input } from '@/components/ui/input';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Textarea } from '@/components/ui/textarea';
import { update } from '@/routes/admin/site-settings';
import { Head, useForm } from '@inertiajs/react';
import React, { FormEventHandler, useState } from 'react';

interface Props {
    site_setting: Record<string, string | null>;
}

type TextKey =
    | 'nama_website'
    | 'deskripsi_website'
    | 'facebook_url'
    | 'instagram_url'
    | 'twitter_url'
    | 'telepon'
    | 'email'
    | 'alamat'
    | 'whatsapp_number'
    | 'daftar_url';

type ImageKey =
    'logo_url' | 'gambar_banner_1' | 'gambar_banner_2' | 'gambar_banner_3';

const bannerKeys = [
    'gambar_banner_1',
    'gambar_banner_2',
    'gambar_banner_3',
] as const;

export default function SiteSettingsPage({ site_setting: s }: Props) {
    const [previews, setPreviews] = useState<Record<ImageKey, string | null>>({
        logo_url: s.logo_url ?? null,
        gambar_banner_1: s.gambar_banner_1 ?? null,
        gambar_banner_2: s.gambar_banner_2 ?? null,
        gambar_banner_3: s.gambar_banner_3 ?? null,
    });

    const handleImageChange =
        (key: ImageKey) => (e: React.ChangeEvent<HTMLInputElement>) => {
            const file = e.target.files?.[0] ?? null;
            setData(key, file);

            const old = previews[key];
            if (old?.startsWith('blob:')) URL.revokeObjectURL(old);

            setPreviews((prev) => ({
                ...prev,
                [key]: file ? URL.createObjectURL(file) : (s[key] ?? null),
            }));
        };

    const { data, setData, post, processing, errors } = useForm({
        _method: 'put', // method spoofing: route tetap PUT
        nama_website: s.nama_website ?? '',
        deskripsi_website: s.deskripsi_website ?? '',
        logo_url: null as File | null,
        facebook_url: s.facebook_url ?? '',
        instagram_url: s.instagram_url ?? '',
        twitter_url: s.twitter_url ?? '',
        telepon: s.telepon ?? '',
        email: s.email ?? '',
        alamat: s.alamat ?? '',
        whatsapp_number: s.whatsapp_number ?? '',
        daftar_url: s.daftar_url ?? '',
        gambar_banner_1: null as File | null,
        gambar_banner_2: null as File | null,
        gambar_banner_3: null as File | null,
    });

    // helper supaya tidak menulis value/onChange berulang
    const bind = (key: TextKey) => ({
        id: key,
        name: key,
        value: data[key],
        onChange: (
            e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>,
        ) => setData(key, e.target.value),
        'aria-invalid': !!errors[key],
    });

    const submit: FormEventHandler = (e) => {
        e.preventDefault();
        post(update('id').url, {
            forceFormData: true, // wajib untuk upload file
            preserveScroll: true,
        });
    };

    return (
        <>
            <Head title="Site Settings" />
            <div className="flex h-full flex-1 flex-col gap-4 overflow-x-auto rounded-xl p-4">
                <Heading
                    title="Site Settings"
                    description="Site Settings Website"
                />

                <form onSubmit={submit} className="space-y-4">
                    <Tabs defaultValue="informasi">
                        <TabsList>
                            <TabsTrigger value="informasi">
                                Informasi Website
                            </TabsTrigger>
                            <TabsTrigger value="sosmed">
                                Link Sosial Media
                            </TabsTrigger>
                            <TabsTrigger value="kontak">
                                Kontak & Alamat
                            </TabsTrigger>
                            <TabsTrigger value="daftar">Daftar URL</TabsTrigger>
                            <TabsTrigger value="gambar_banner">
                                Gambar Banner
                            </TabsTrigger>
                        </TabsList>

                        <TabsContent value="informasi">
                            <Card>
                                <CardHeader>
                                    <CardTitle>Informasi Website</CardTitle>
                                    <CardDescription>
                                        Nama, deskripsi, dan logo website
                                    </CardDescription>
                                </CardHeader>
                                <CardContent>
                                    <FieldGroup>
                                        <Field>
                                            <FieldLabel htmlFor="nama_website">
                                                Nama Website
                                            </FieldLabel>
                                            <Input
                                                {...bind('nama_website')}
                                                placeholder="Nama Website"
                                            />
                                            {errors.nama_website && (
                                                <p className="text-sm text-destructive">
                                                    {errors.nama_website}
                                                </p>
                                            )}
                                        </Field>
                                        <Field>
                                            <FieldLabel htmlFor="deskripsi_website">
                                                Deskripsi Website
                                            </FieldLabel>
                                            <Textarea
                                                {...bind('deskripsi_website')}
                                                placeholder="Deskripsi website"
                                            />
                                            {errors.deskripsi_website && (
                                                <p className="text-sm text-destructive">
                                                    {errors.deskripsi_website}
                                                </p>
                                            )}
                                        </Field>
                                        <Field>
                                            <FieldLabel htmlFor="logo_url">
                                                Logo Website
                                            </FieldLabel>
                                            {previews.logo_url && (
                                                <img
                                                    src={previews.logo_url}
                                                    alt="Logo"
                                                    className="h-16 w-16 object-contain"
                                                />
                                            )}
                                            <Input
                                                id="logo_url"
                                                type="file"
                                                accept="image/*"
                                                onChange={handleImageChange(
                                                    'logo_url',
                                                )}
                                            />
                                            {errors.logo_url && (
                                                <p className="text-sm text-destructive">
                                                    {errors.logo_url}
                                                </p>
                                            )}
                                        </Field>
                                    </FieldGroup>
                                </CardContent>
                            </Card>
                        </TabsContent>

                        <TabsContent value="sosmed">
                            <Card>
                                <CardHeader>
                                    <CardTitle>Link Sosial Media</CardTitle>
                                </CardHeader>
                                <CardContent>
                                    <FieldGroup>
                                        {(
                                            [
                                                'facebook_url',
                                                'instagram_url',
                                                'twitter_url',
                                            ] as const
                                        ).map((key) => (
                                            <Field key={key}>
                                                <FieldLabel htmlFor={key}>
                                                    {key
                                                        .replace('_url', '')
                                                        .replace(/^./, (c) =>
                                                            c.toUpperCase(),
                                                        )}
                                                </FieldLabel>
                                                <Input
                                                    {...bind(key)}
                                                    placeholder="https://..."
                                                />
                                                {errors[key] && (
                                                    <p className="text-sm text-destructive">
                                                        {errors[key]}
                                                    </p>
                                                )}
                                            </Field>
                                        ))}
                                    </FieldGroup>
                                </CardContent>
                            </Card>
                        </TabsContent>

                        <TabsContent value="kontak">
                            <Card>
                                <CardHeader>
                                    <CardTitle>Informasi Kontak</CardTitle>
                                </CardHeader>
                                <CardContent>
                                    <FieldGroup>
                                        <Field>
                                            <FieldLabel htmlFor="telepon">
                                                Nomor Telepon
                                            </FieldLabel>
                                            <Input
                                                {...bind('telepon')}
                                                type="tel"
                                                placeholder="021-xxxxxx"
                                            />
                                        </Field>
                                        <Field>
                                            <FieldLabel htmlFor="whatsapp_number">
                                                WhatsApp
                                            </FieldLabel>
                                            <Input
                                                {...bind('whatsapp_number')}
                                                type="tel"
                                                placeholder="628xxxxxxxxxx"
                                            />
                                        </Field>
                                        <Field>
                                            <FieldLabel htmlFor="email">
                                                Email
                                            </FieldLabel>
                                            <Input
                                                {...bind('email')}
                                                type="email"
                                                placeholder="email@example.com"
                                            />
                                        </Field>
                                        <Field>
                                            <FieldLabel htmlFor="alamat">
                                                Alamat
                                            </FieldLabel>
                                            <Textarea
                                                {...bind('alamat')}
                                                placeholder="Alamat"
                                            />
                                        </Field>
                                    </FieldGroup>
                                </CardContent>
                            </Card>
                        </TabsContent>

                        <TabsContent value="daftar">
                            <Card>
                                <CardHeader>
                                    <CardTitle>Daftar URL</CardTitle>
                                    <CardDescription>
                                        Alamat website untuk melakukan
                                        pendaftaran mahasiswa baru
                                    </CardDescription>
                                </CardHeader>
                                <CardContent>
                                    <FieldGroup>
                                        <Field>
                                            <FieldLabel htmlFor="daftar_url">
                                                Alamat Web Daftar / Daftar URL
                                            </FieldLabel>
                                            <Input
                                                {...bind('daftar_url')}
                                                placeholder="Daftar URL"
                                            />
                                            {errors.daftar_url && (
                                                <p className="text-sm text-destructive">
                                                    {errors.daftar_url}
                                                </p>
                                            )}
                                        </Field>
                                    </FieldGroup>
                                </CardContent>
                            </Card>
                        </TabsContent>

                        <TabsContent value="gambar_banner">
                            <Card>
                                <CardHeader>
                                    <CardTitle>Gambar Banner</CardTitle>
                                    <CardDescription>
                                        Gambar Banner untuk di beranda
                                    </CardDescription>
                                </CardHeader>
                                <CardContent>
                                    <FieldGroup>
                                        {bannerKeys.map((key, i) => (
                                            <Field key={key}>
                                                <FieldLabel htmlFor={key}>
                                                    Gambar Banner {i + 1}
                                                </FieldLabel>
                                                {previews[key] && (
                                                    <img
                                                        src={previews[key]!}
                                                        alt={key}
                                                        className="h-24 w-auto rounded object-contain"
                                                    />
                                                )}
                                                <Input
                                                    id={key}
                                                    type="file"
                                                    accept="image/*"
                                                    onChange={handleImageChange(
                                                        key,
                                                    )}
                                                />
                                                {errors[key] && (
                                                    <p className="text-sm text-destructive">
                                                        {errors[key]}
                                                    </p>
                                                )}
                                            </Field>
                                        ))}
                                    </FieldGroup>
                                </CardContent>
                            </Card>
                        </TabsContent>
                    </Tabs>

                    {Object.keys(errors).length > 0 && (
                        <div className="rounded-md border border-destructive p-3 text-sm text-destructive">
                            <p className="font-medium">Data belum tersimpan:</p>
                            <ul className="list-disc pl-5">
                                {Object.entries(errors).map(([key, msg]) => (
                                    <li key={key}>{msg}</li>
                                ))}
                            </ul>
                        </div>
                    )}

                    <Button type="submit" disabled={processing}>
                        {processing ? 'Menyimpan...' : 'Simpan Perubahan'}
                    </Button>
                </form>
            </div>
        </>
    );
}

SiteSettingsPage.layout = {
    breadcrumbs: [{ title: 'Site Settings' }],
};
