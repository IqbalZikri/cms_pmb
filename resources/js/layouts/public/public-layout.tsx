import { FooterPublic } from '@/components/public/footer';
import NavbarPublic from '@/components/public/navbar';
import { useTracking } from '@/hooks/use-tracking';
import { useEffect } from 'react';

export default function PublicLayout({
    children,
}: {
    children: React.ReactNode;
}) {
    useTracking();
    useEffect(() => {
        const root = document.documentElement;
        root.classList.add('public-theme');
        return () => root.classList.remove('public-theme');
    }, []);
    return (
        <div className="min-h-screen">
            <NavbarPublic />
            {children}
            <FooterPublic />
        </div>
    );
}
