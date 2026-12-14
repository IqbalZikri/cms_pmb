import { Fakultas } from './fakultas';
import { Prodi } from './prodi';

export type biayaPendaftaran = {
    id: number;
    prodi_id: number;
    prodi: Prodi;
    tes: number | null;
    rapor: number | null;
    beasiswa: number | null;
    pindahan: number | null;
    rpl_tk: number | null;
    rpl_pk: number | null;
};

export type dpp = {
    id: number;
    fakultas_id: number;
    fakultas: Fakultas;
    prodi_id: number;
    prodi: Prodi;
    jenis_kelas: string;
    spp_bulan: number;
    dana_pengembangan: number;
    kegiatan: number;
    kebutuhan: number;
};

export type komponenBiaya = {
    id: number;
    nm_komponen: string | null;
    deskripsi: string | null;
};
