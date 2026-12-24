import type { Proveedor } from './proveedor';

export interface Servicio {
  id?: number;
  proveedor_id: number;
  nombre: string;
  proveedor?: Proveedor;
}