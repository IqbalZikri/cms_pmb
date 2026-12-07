import { Link, usePage } from '@inertiajs/react';
import { ChevronDown, Menu, X } from 'lucide-react';
import { useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { Button } from '../ui/button';
import fakultasUrl from '@/routes/fakultas';
import jalurPendaftaran from '@/routes/jalurPendaftaran';
import biayaKuliah from '@/routes/biayaKuliah';
import beasiswa from '@/routes/beasiswa';
import panduan from '@/routes/panduan';
import faq from '@/routes/faq';
import brosur from '@/routes/brosur';
import kontak from '@/routes/kontak';
import HoverDropdown from './HoverDropdown';
import programAkademik from '@/routes/programAkademik';
import { SharedData } from '@/pages/interface/siteData';

const berandaLink = { label: 'Beranda', href: '/' };

const navGroups = [
    {
        label: 'Akademik',
        items: [
            {
                label: 'Program Sarjana',
                href: programAkademik.programSarjanaPage.url(),
            },
            {
                label: 'Program Magister',
                href: programAkademik.programMagisterPage.url(),
            },
            {
                label: 'Program Profesi',
                href: programAkademik.programProfesiPage.url(),
            },
            {
                label: 'Program Internasional',
                href: programAkademik.programInternaionalPage.url(),
            },
        ],
    },
    {
        label: 'Pendaftaran',
        items: [
            { label: 'Jalur Pendaftaran', href: jalurPendaftaran.public.url() },
            { label: 'Biaya Kuliah', href: biayaKuliah.public.url() },
            { label: 'Beasiswa', href: beasiswa.public.url() },
        ],
    },
    {
        label: 'Unduhan',
        items: [
            { label: 'Brosur', href: brosur.public.url() },
            { label: 'Panduan Pendaftaran', href: panduan.public.url() },
        ],
    },
    {
        label: 'Bantuan',
        items: [
            { label: 'FAQ', href: faq.public.url() },
            { label: 'Kontak', href: kontak.public.url() },
        ],
    },
];

export default function NavbarPublic() {
    const [open, setOpen] = useState(false);
    const [openGroup, setOpenGroup] = useState<string | null>(null);
    const { site } = usePage<SharedData>().props;

    console.log(site);
    

    const { url } = usePage();
    const path = url.split('?')[0];

    const isActive = (href: string) =>
        href === '/'
            ? path === '/'
            : path === href || path.startsWith(`${href}/`);

    const isGroupActive = (items: { href: string }[]) =>
        items.some((item) => isActive(item.href));

    const closeMenu = () => {
        setOpen(false);
        setOpenGroup(null);
    };

    return (
        <header className="sticky top-0 z-50 border-b border-border/70 bg-background/95 backdrop-blur-xl">
            <div className="page-shell flex items-center justify-between md:h-30">
                <Link
                    href="/"
                    className="flex min-w-0 items-center gap-3"
                    aria-label="PMB UCA - Beranda"
                >
                    <img
                        src="/logo_uca.jpg"
                        alt="Logo Universitas Cendekia Abditama"
                        className="w-[70px] max-w-[100px] shrink-0 object-contain md:w-[100px]"
                    />
                    <div className="min-w-0 border-l border-border pl-3">
                        <strong className="block text-xl leading-none font-light text-[#0f7134] text-shadow-lg/10 md:text-3xl">
                            Penerimaan
                            <br />
                            Mahasiswa Baru
                        </strong>
                    </div>
                </Link>

                {/* Desktop nav */}
                <nav
                    className="hidden items-center gap-1 lg:flex"
                    aria-label="Navigasi utama"
                >
                    <Link
                        href={berandaLink.href}
                        className={`nav-link text-xl ${isActive(berandaLink.href) ? 'nav-link-active' : ''}`}
                        aria-current={
                            isActive(berandaLink.href) ? 'page' : undefined
                        }
                        viewTransition
                    >
                        {berandaLink.label}
                    </Link>

                    {navGroups.map((group) => (
                        <HoverDropdown
                            key={group.label}
                            label={group.label}
                            items={group.items}
                            isActive={isActive}
                        />
                    ))}

                    <Button asChild className="ml-2 p-[25px] text-xl">
                        <a
                            href={site.daftar_url ?? '#'}
                            target="_blank"
                            rel="noopener noreferrer"
                        >
                            Login
                        </a>
                    </Button>
                </nav>

                <Button
                    size="icon"
                    variant="ghost"
                    className="lg:hidden"
                    onClick={() => (open ? closeMenu() : setOpen(true))}
                    aria-label={open ? 'Tutup menu' : 'Buka menu'}
                    aria-expanded={open}
                >
                    {open ? <X /> : <Menu />}
                </Button>
            </div>

            {/* Mobile nav */}
            <AnimatePresence>
                {open && (
                    <motion.nav
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: 'auto', opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        className="overflow-hidden border-t bg-background lg:hidden"
                    >
                        <div className="page-shell space-y-1 py-4">
                            <Link
                                href={berandaLink.href}
                                onClick={closeMenu}
                                className={`mobile-link ${isActive(berandaLink.href) ? 'mobile-link-active' : ''}`}
                                viewTransition
                            >
                                {berandaLink.label}
                            </Link>

                            {navGroups.map((group) => {
                                const expanded = openGroup === group.label;
                                return (
                                    <div key={group.label}>
                                        <button
                                            type="button"
                                            onClick={() =>
                                                setOpenGroup(
                                                    expanded
                                                        ? null
                                                        : group.label,
                                                )
                                            }
                                            aria-expanded={expanded}
                                            className={`mobile-link flex w-full items-center justify-between ${
                                                isGroupActive(group.items)
                                                    ? 'mobile-link-active'
                                                    : ''
                                            }`}
                                        >
                                            {group.label}
                                            <ChevronDown
                                                className={`h-4 w-4 transition-transform duration-200 ${
                                                    expanded ? 'rotate-180' : ''
                                                }`}
                                            />
                                        </button>

                                        <AnimatePresence initial={false}>
                                            {expanded && (
                                                <motion.div
                                                    initial={{
                                                        height: 0,
                                                        opacity: 0,
                                                    }}
                                                    animate={{
                                                        height: 'auto',
                                                        opacity: 1,
                                                    }}
                                                    exit={{
                                                        height: 0,
                                                        opacity: 0,
                                                    }}
                                                    className="ml-3 overflow-hidden border-l border-border pl-3"
                                                >
                                                    {group.items.map((item) => (
                                                        <Link
                                                            key={item.href}
                                                            href={item.href}
                                                            onClick={closeMenu}
                                                            className={`mobile-link ${isActive(item.href) ? 'mobile-link-active' : ''}`}
                                                            viewTransition
                                                        >
                                                            {item.label}
                                                        </Link>
                                                    ))}
                                                </motion.div>
                                            )}
                                        </AnimatePresence>
                                    </div>
                                );
                            })}

                            <Button asChild className="mt-3 w-full">
                                <a
                                    href={site.daftar_url ?? "#"}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                >
                                    Login
                                </a>
                            </Button>
                        </div>
                    </motion.nav>
                )}
            </AnimatePresence>
        </header>
    );
}
