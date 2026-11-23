import { Prodi } from '@/types/prodi';

export interface Fakultas {
    id: number;
    nm_fakultas: string;
    gambar: string;
    prodis: Prodi[];
    link_web: string;
}