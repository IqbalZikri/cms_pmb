import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { dashboard } from '@/routes/admin';
import { Head, Link } from '@inertiajs/react';
import {
    CartesianGrid,
    Line,
    LineChart,
    ResponsiveContainer,
    Tooltip,
    XAxis,
    YAxis,
} from 'recharts';

interface Props {
    days: number;
    stats: {
        views: number;
        visitors: number;
        avg_duration: number;
        clicks: number;
    };
    daily: { tanggal: string; views: number; visitors: number }[];
    top_pages: { path: string; views: number; avg_duration: number }[];
    top_clicks: { label: string; total: number }[];
    devices: { device: string; total: number }[];
    referrers: { referrer: string; total: number }[];
}

const durasi = (s: number) =>
    s >= 60 ? `${Math.floor(s / 60)}m ${s % 60}d` : `${s}d`;

function Daftar({
    judul,
    rows,
}: {
    judul: string;
    rows: { nama: string; nilai: string | number }[];
}) {
    return (
        <Card>
            <CardHeader>
                <CardTitle>{judul}</CardTitle>
            </CardHeader>
            <CardContent>
                {rows.length === 0 ? (
                    <p className="text-sm text-muted-foreground">
                        Belum ada data.
                    </p>
                ) : (
                    <ul className="space-y-2 text-sm">
                        {rows.map((r) => (
                            <li
                                key={r.nama}
                                className="flex justify-between gap-4"
                            >
                                <span className="truncate">{r.nama}</span>
                                <span className="font-semibold">{r.nilai}</span>
                            </li>
                        ))}
                    </ul>
                )}
            </CardContent>
        </Card>
    );
}

export default function Dashboard({
    days,
    stats,
    daily,
    top_pages,
    top_clicks,
    devices,
    referrers,
}: Props) {
    const kartu = [
        { label: 'Total Kunjungan', nilai: stats.views },
        { label: 'Pengunjung Unik', nilai: stats.visitors },
        { label: 'Rata-rata Durasi', nilai: durasi(stats.avg_duration) },
        { label: 'Total Klik', nilai: stats.clicks },
    ];

    return (
        <>
            <Head title="Analitik" />
            <div className="flex flex-col gap-4 p-4">
                <div className="flex items-center justify-between">
                    <h1 className="text-2xl font-bold">Analitik Website</h1>
                    <div className="flex gap-2">
                        {[7, 30, 90].map((d) => (
                            <Link
                                key={d}
                                href={`/admin/dashboard?days=${d}`}
                                preserveScroll
                                className={`rounded-md border px-3 py-1 text-sm ${d === days ? 'bg-primary text-primary-foreground' : ''}`}
                            >
                                {d} hari
                            </Link>
                        ))}
                    </div>
                </div>

                <div className="grid grid-cols-2 gap-4 lg:grid-cols-4">
                    {kartu.map((k) => (
                        <Card key={k.label}>
                            <CardHeader>
                                <CardTitle className="text-sm font-medium text-muted-foreground">
                                    {k.label}
                                </CardTitle>
                            </CardHeader>
                            <CardContent className="text-3xl font-bold">
                                {k.nilai}
                            </CardContent>
                        </Card>
                    ))}
                </div>

                <Card>
                    <CardHeader>
                        <CardTitle>Kunjungan per hari</CardTitle>
                    </CardHeader>
                    <CardContent className="h-72">
                        <ResponsiveContainer width="100%" height="100%">
                            <LineChart data={daily}>
                                <CartesianGrid strokeDasharray="3 3" />
                                <XAxis
                                    dataKey="tanggal"
                                    tickFormatter={(v) => v.slice(5)}
                                />
                                <YAxis allowDecimals={false} />
                                <Tooltip />
                                <Line
                                    type="monotone"
                                    dataKey="views"
                                    name="Kunjungan"
                                    stroke="#0f7134"
                                    strokeWidth={2}
                                />
                                <Line
                                    type="monotone"
                                    dataKey="visitors"
                                    name="Pengunjung"
                                    stroke="#c96517"
                                    strokeWidth={2}
                                />
                            </LineChart>
                        </ResponsiveContainer>
                    </CardContent>
                </Card>

                <div className="grid gap-4 lg:grid-cols-2">
                    <Daftar
                        judul="Halaman teratas"
                        rows={top_pages.map((p) => ({
                            nama: p.path,
                            nilai: `${p.views}× · ${durasi(Number(p.avg_duration))}`,
                        }))}
                    />
                    <Daftar
                        judul="Klik tombol"
                        rows={top_clicks.map((c) => ({
                            nama: c.label,
                            nilai: c.total,
                        }))}
                    />
                    <Daftar
                        judul="Perangkat"
                        rows={devices.map((d) => ({
                            nama: d.device,
                            nilai: d.total,
                        }))}
                    />
                    <Daftar
                        judul="Sumber kunjungan"
                        rows={referrers.map((r) => ({
                            nama: r.referrer,
                            nilai: r.total,
                        }))}
                    />
                </div>
            </div>
        </>
    );
}

Dashboard.layout = {
    breadcrumbs: [
        {
            title: 'Dashboard',
            href: dashboard(),
        },
    ],
};
