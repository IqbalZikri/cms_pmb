import { Fakultas } from "./fakultas";

export type Brosur = {
    nm_brosur: string;
    fakultas_id: number;
    fakultas?: Fakultas;
    gambar: string;
    deskripsi: string;
    file: string;
}