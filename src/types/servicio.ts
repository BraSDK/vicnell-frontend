import type { Proveedor } from './proveedor';

export interface Servicio {
  id?: number;
  proveedor_id: number;
  nombre: string;
  unidad_medida: string;
  costo_base: string | number;
  proveedor?: Proveedor;
}