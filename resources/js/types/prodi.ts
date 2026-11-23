import { Fakultas } from './fakultas';

export interface Prodi {
    id: number;
    fakultas_id: number;
    fakultas: Fakultas;
    nm_prodi: string;
    jenjang: string;
    akreditasi: string;
    tersedia_reguler: boolean;
    tersedia_rpl: boolean;
    tersedia_kelas_reguler: boolean;
    tersedia_hybrid: boolean;
}
