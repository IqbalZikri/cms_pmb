import { Link } from '@inertiajs/react';

interface PaginationLink {
    url: string | null;
    label: string;
    active: boolean;
}

interface PaginationProps {
    links: PaginationLink[];
    from: number | null;
    to: number | null;
    total: number;
}

export default function Pagination({
    links,
    from,
    to,
    total,
}: PaginationProps) {
    if (total === 0) return null;

    const decodeLabel = (label: string) =>
        label
            .replace('&laquo;', '«')
            .replace('&raquo;', '»')
            .replace('Previous', 'Sebelumnya')
            .replace('Next', 'Selanjutnya');

    return (
        <div className="flex flex-col items-center justify-between gap-4 border-t pt-4 sm:flex-row">
            <p className="text-sm text-muted-foreground">
                Menampilkan <span className="font-medium">{from}</span> sampai{' '}
                <span className="font-medium">{to}</span> dari{' '}
                <span className="font-medium">{total}</span> data
            </p>

            <div className="flex flex-wrap items-center justify-center gap-1">
                {links.map((link, index) => (
                    <Link
                        key={index}
                        href={link.url ?? '#'}
                        preserveScroll
                        preserveState
                        className={`inline-flex h-9 min-w-9 items-center justify-center rounded-md border px-3 text-sm transition-colors ${
                            link.active
                                ? 'border-primary bg-primary text-primary-foreground'
                                : link.url
                                  ? 'border-input bg-background hover:bg-accent hover:text-accent-foreground'
                                  : 'pointer-events-none border-input bg-muted text-muted-foreground opacity-50'
                        }`}
                        aria-current={link.active ? 'page' : undefined}
                        aria-disabled={!link.url}
                    >
                        {decodeLabel(link.label)}
                    </Link>
                ))}
            </div>
        </div>
    );
}
