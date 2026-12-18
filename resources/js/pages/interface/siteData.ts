export interface SiteData {
    nama: string | null;
    logo: string | undefined;
    alamat: string | null;
    email: string | null;
    telepon: string | null;
    whatsapp: string | null;
    facebook: string | null;
    instagram: string | null;
    twitter: string | null;
    tiktok: string | null;
    daftar_url: string | null;
    gambar_banner_1: string;
    gambar_banner_2: string | null;
    gambar_banner_3: string | null;
    popup_aktif?: string | null;
    popup_judul?: string | null;
    popup_link?: string | null;
    popup_gambar?: string | null;
}

export interface PeriodeAkademikAktif {
    periode_akademik: string | null;
}

export interface SharedData {
    // ...props yang sudah ada
    site: SiteData;
    periodeAkademik: PeriodeAkademikAktif;
    [key: string]: unknown;
}
