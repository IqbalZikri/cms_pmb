import { useState } from 'react';
import { ArrowUpRight, CheckCircle2, FileText, Wallet } from 'lucide-react';

export interface DetailBeasiswaProps {
    persyaratan: string[];
    seleksi: string[];
    pembiayaan: string;
    catatan?: string;
    tautan?: {
        label: string;
        url: string;
    }[];
}

type TabAktif = 'persyaratan' | 'seleksi' | 'pembiayaan';

export default function DetailBeasiswa({
    persyaratan,
    seleksi,
    pembiayaan,
    catatan,
    tautan,
}: DetailBeasiswaProps) {
    const [tabAktif, setTabAktif] = useState<TabAktif>('persyaratan');

    const tabs = [
        {
            id: 'persyaratan' as const,
            label: 'Persyaratan',
            icon: FileText,
        },
        {
            id: 'seleksi' as const,
            label: 'Seleksi',
            icon: CheckCircle2,
        },
        {
            id: 'pembiayaan' as const,
            label: 'Pembiayaan',
            icon: Wallet,
        },
    ];

    return (
        <div className="mt-7">
            {/* TAB NAVIGATION */}
            <div
                role="tablist"
                aria-label="Informasi beasiswa"
                className="flex flex-wrap gap-1 border-b border-border"
            >
                {tabs.map((tab) => {
                    const Icon = tab.icon;
                    const aktif = tabAktif === tab.id;

                    return (
                        <button
                            key={tab.id}
                            type="button"
                            role="tab"
                            aria-selected={aktif}
                            onClick={() => setTabAktif(tab.id)}
                            className={`inline-flex items-center gap-2 border-b-2 px-3 py-3 text-xs font-semibold transition sm:px-4 sm:text-sm ${
                                aktif
                                    ? 'border-[var(--forest)] text-[var(--forest)]'
                                    : 'border-transparent text-muted-foreground hover:text-[var(--forest)]'
                            }`}
                        >
                            <Icon size={16} />
                            {tab.label}
                        </button>
                    );
                })}
            </div>

            {/* TAB CONTENT */}
            <div role="tabpanel" className="min-h-48 pt-6">
                {/* PERSYARATAN */}
                {tabAktif === 'persyaratan' && (
                    <ul className="space-y-4">
                        {persyaratan.map((item, index) => (
                            <li
                                key={index}
                                className="flex items-start gap-3 text-sm leading-7 text-muted-foreground"
                            >
                                <CheckCircle2
                                    size={17}
                                    className="mt-1 shrink-0 text-[var(--forest)]"
                                />

                                <span>{item}</span>
                            </li>
                        ))}
                    </ul>
                )}

                {/* SELEKSI */}
                {tabAktif === 'seleksi' && (
                    <ol className="space-y-4">
                        {seleksi.map((item, index) => (
                            <li
                                key={index}
                                className="flex items-start gap-3 text-sm leading-7 text-muted-foreground"
                            >
                                <span className="flex size-6 shrink-0 items-center justify-center rounded-full bg-[var(--forest)]/10 text-xs font-bold text-[var(--forest)]">
                                    {index + 1}
                                </span>

                                <span>{item}</span>
                            </li>
                        ))}
                    </ol>
                )}

                {/* PEMBIAYAAN */}
                {tabAktif === 'pembiayaan' && (
                    <div className="rounded-xl bg-[var(--surface)] p-5">
                        <div className="mb-3 flex items-center gap-2 text-[var(--forest)]">
                            <Wallet size={19} />

                            <span className="text-sm font-bold">
                                Ketentuan Pembiayaan
                            </span>
                        </div>

                        <p className="text-sm leading-7 text-muted-foreground">
                            {pembiayaan}
                        </p>

                        {/* TAUTAN PENDAFTARAN */}
                        {tautan && tautan.length > 0 && (
                            <div className="mt-5 flex flex-wrap gap-3">
                                {tautan.map((link) => (
                                    <a
                                        key={link.url}
                                        href={link.url}
                                        target="_blank"
                                        rel="noreferrer"
                                        className="inline-flex items-center gap-2 rounded-full bg-[var(--forest)] px-4 py-2.5 text-xs font-semibold text-white transition hover:bg-[var(--forest)]/90"
                                    >
                                        {link.label}
                                        <ArrowUpRight size={15} />
                                    </a>
                                ))}

                                {/* CATATAN */}
                                {catatan && (
                                    <p className="mt-5 rounded-lg border border-[var(--gold)]/30 bg-[var(--gold)]/10 p-4 text-xs leading-6 text-muted-foreground">
                                        {catatan}
                                    </p>
                                )}
                            </div>
                        )}
                    </div>
                )}
            </div>
        </div>
    );
}
