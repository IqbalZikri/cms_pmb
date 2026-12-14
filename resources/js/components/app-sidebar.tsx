import { Link } from '@inertiajs/react';
import {
    Award,
    Bookmark,
    BookOpen,
    CalendarRange,
    CircleHelp,
    ClipboardList,
    Cog,
    FileText,
    FolderGit2,
    LayoutGrid,
    ListCheck,
    Newspaper,
    NotebookText,
    Timer,
    University,
    WalletCards,
} from 'lucide-react';
import AppLogo from '@/components/app-logo';
import { NavFooter } from '@/components/nav-footer';
import { NavMain } from '@/components/nav-main';
import { NavUser } from '@/components/nav-user';
import {
    Sidebar,
    SidebarContent,
    SidebarFooter,
    SidebarHeader,
    SidebarMenu,
    SidebarMenuButton,
    SidebarMenuItem,
} from '@/components/ui/sidebar';
import { dashboard } from '@/routes/admin';
import type { NavItem } from '@/types';
import { index as index_fakultas } from '@/routes/admin/fakultas';
import { index as index_jalur_pendaftaran } from '@/routes/admin/jalur-pendaftaran';
import { index as index_prodi } from '@/routes/admin/prodi';
import { index as tahap_registrasi } from '@/routes/admin/tahap-registrasi';
import { index as site_settings } from '@/routes/admin/site-settings';
import { index as brosur } from '@/routes/admin/brosur';
import programAkademik from '@/routes/admin/program-akademik';
import periodeAkademik from '@/routes/admin/periode-akademik';
import biayaKuliah from '@/routes/admin/biayaKuliah';
import waktuPendaftaran from '@/routes/admin/waktu-pendaftaran';
import faq from '@/routes/admin/faq';
import panduanPendaftaran from '@/routes/admin/panduan-pendaftaran';
import kategori from '@/routes/admin/kategori';
import program from '@/routes/admin/program';

const mainNavItems: NavItem[] = [
    {
        title: 'Dashboard',
        href: dashboard(),
        icon: LayoutGrid,
    },
    {
        title: 'Periode Akademik',
        href: periodeAkademik.index(),
        icon: CalendarRange,
    },
    {
        title: 'Program Akademik',
        href: programAkademik.index(),
        icon: Bookmark,
    },
    {
        title: 'Jalur Pendaftaran',
        href: index_jalur_pendaftaran(),
        icon: ListCheck,
    },
    {
        title: 'Fakultas',
        href: index_fakultas(),
        icon: University,
    },
    {
        title: 'Program Studi',
        href: index_prodi(),
        icon: BookOpen,
    },
    {
        title: 'Tahap Registrasi',
        href: tahap_registrasi(),
        icon: ClipboardList,
    },
    {
        title: 'Waktu Pendaftaran',
        href: waktuPendaftaran.index(),
        icon: Timer,
    },
    {
        title: 'Biaya Kuliah',
        href: biayaKuliah.index(),
        icon: WalletCards,
    },
    {
        title: 'Kategori Beasiswa',
        href: kategori.index(),
        icon: Award,
    },
    {
        title: 'Program Beasiswa',
        href: program.index(),
        icon: Award,
    },
    {
        title: 'Brosur',
        href: brosur(),
        icon: FileText,
    },
    {
        title: 'Panduan Pendaftaran',
        href: panduanPendaftaran.index(),
        icon: NotebookText,
    },
    {
        title: 'FAQ',
        href: faq.index(),
        icon: CircleHelp,
    },
];

const footerNavItems: NavItem[] = [
    {
        title: 'Site Settings',
        href: site_settings(),
        icon: Cog,
    },
];

export function AppSidebar() {
    return (
        <Sidebar collapsible="icon" variant="inset">
            <SidebarHeader>
                <SidebarMenu>
                    <SidebarMenuItem>
                        <SidebarMenuButton size="lg" asChild>
                            <Link href={dashboard()} prefetch>
                                <AppLogo />
                            </Link>
                        </SidebarMenuButton>
                    </SidebarMenuItem>
                </SidebarMenu>
            </SidebarHeader>

            <SidebarContent>
                <NavMain items={mainNavItems} />
            </SidebarContent>

            <SidebarFooter>
                <NavFooter items={footerNavItems} className="mt-auto" />
                <NavUser />
            </SidebarFooter>
        </Sidebar>
    );
}
