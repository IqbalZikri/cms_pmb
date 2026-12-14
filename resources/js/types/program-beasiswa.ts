// Catatan: tipe `Beasiswa` lama (dengan nm_beasiswa) di '@/types/beasiswa'
// dipakai beranda dan tidak diubah. File ini khusus halaman Beasiswa.

export type TautanBeasiswa = {
    label: string;
    url: string;
};

export type ProgramBeasiswa = {
    id: number;
    kategori_beasiswa_id: number;
    nama: string;
    slogan: string | null;
    deskripsi: string;
    icon: string;
    ketentuan_umum: string[] | null;
    persyaratan: string[] | null;
    seleksi: string[] | null;
    keunggulan: string[] | null;
    mekanisme: string[] | null;
    catatan: string[] | null;
    tautan: TautanBeasiswa[] | null;
    pembiayaan: string | null;
    pelaksanaan: string | null;
    status_prosedur: string | null;
    urutan: number;
    aktif: boolean;
};

export type KategoriBeasiswa = {
    id: number;
    nama: string;
    slogan: string | null;
    deskripsi: string | null;
    icon: string;
    programs: ProgramBeasiswa[];
};