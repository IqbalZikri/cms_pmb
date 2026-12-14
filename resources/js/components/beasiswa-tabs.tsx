import { Link, usePage } from '@inertiajs/react';

const tabs = [
    { href: '/admin/beasiswa/kategori', label: 'Kategori' },
    { href: '/admin/beasiswa/program', label: 'Program' },
];

export default function BeasiswaTabs() {
    const { url } = usePage();

    return (
        <div className="flex gap-2 border-b">
            {tabs.map((tab) => {
                const aktif = url.startsWith(tab.href);

                return (
                    <Link
                        key={tab.href}
                        href={tab.href}
                        className={`-mb-px border-b-2 px-4 py-2 text-sm font-semibold ${
                            aktif
                                ? 'border-black text-black'
                                : 'border-transparent text-muted-foreground hover:text-black'
                        }`}
                    >
                        {tab.label}
                    </Link>
                );
            })}
        </div>
    );
}
