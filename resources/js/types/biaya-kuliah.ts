import { Prodi } from "./prodi";

export type biayaPendaftaran = {
    id: number;
    prodi_id: number;
    prodis: Prodi;
    tes: number | null;
    rapor: number | null;
    beasiswa: number | null;
    pindahan: number | null;
    rpl_tk: number | null;
    rpl_pk: number | null;
};

export type komponenBiaya = {
    id: number;
    nm_komponen: string | null;
    deskripsi: string | null;
};
