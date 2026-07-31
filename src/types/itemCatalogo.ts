import type {Proveedor} from '../types/proveedor';

export interface ItemCatalogo {
    id?: number;
    proveedor_id: string | number;
    nombre: string;
    tipo: 'material' | 'servicio';
    unidad_medida: string;
    costo_base: number | string;
    proveedor?: Proveedor;
    created_at?: string;
    updated_at?: string;
}