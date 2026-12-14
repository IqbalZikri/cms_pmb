import { Fakultas } from './fakultas';

export interface Prodi {
    id: number;
    fakultas_id: number;
    fakultas: Fakultas;
    nm_prodi: string;
    jenjang: string;
    akreditasi: string;
    tersedia_reguler_jalur_masuk: boolean;
    tersedia_rpl_jalur_masuk: boolean;
    tersedia_reguler_jenis_kelas: boolean;
    tersedia_hybrid_jenis_kelas: boolean;
}
