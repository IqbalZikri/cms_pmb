export type JalurPendaftaran = {
    id: number;
    nm_jalur_pendaftaran: string;
    gambar: string | null;
    status: 'Aktif' | 'Nonaktif';
    options: {
        id: number;
        nama: string;
        deskripsi: string | null;
    }[] | null;
};