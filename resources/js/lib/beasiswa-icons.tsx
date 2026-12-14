import {
    Award,
    Bike,
    BookMarked,
    BookOpen,
    Building2,
    GraduationCap,
    Heart,
    HeartHandshake,
    Landmark,
    Medal,
    ShieldCheck,
    Star,
    Users,
    Wallet,
    type LucideIcon,
} from 'lucide-react';

/**
 * Kunci di sini HARUS sama dengan KategoriBeasiswa::ICONS di PHP.
 * Untuk menambah ikon: tambah di sini dan di konstanta ICONS pada model.
 */
export const beasiswaIcons: Record<string, LucideIcon> = {
    award: Award,
    'book-marked': BookMarked,
    'book-open': BookOpen,
    bike: Bike,
    building: Building2,
    'graduation-cap': GraduationCap,
    heart: Heart,
    'heart-handshake': HeartHandshake,
    landmark: Landmark,
    medal: Medal,
    star: Star,
    users: Users,
    'shield-check': ShieldCheck,
    wallet: Wallet,
};

export function ikonBeasiswa(name?: string | null): LucideIcon {
    return beasiswaIcons[name ?? ''] ?? GraduationCap;
}

export function Ikon({
    name,
    size = 20,
    className,
}: {
    name?: string | null;
    size?: number;
    className?: string;
}) {
    const Icon = ikonBeasiswa(name);

    return <Icon size={size} className={className} />;
}