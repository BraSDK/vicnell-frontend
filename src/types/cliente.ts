export interface Cliente {
    id?: number;
    razon_social: string;
    ruc: string;
    nombre_contacto: string;
    correo: string;
    telefono: string;
    direccion: string
    created_at?: string;
    updated_at?: string;
    margen_1?: number | null;
    margen_2?: number | null;
    margen_3?: number | null;
}