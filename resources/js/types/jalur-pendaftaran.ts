export type JalurPendaftaran = {
    id: string;
    nm_jalur_pendaftaran: string;
    deskripsi: string;
    gambar: File | null;
    ketentuan_umum: string;
    jadwal_pelaksanaan: string;
    prosedur_pendaftaran: string;
    ketentuan_seleksi: string;
    ketentuan_pembiayaan: string;
    status: string;
};
