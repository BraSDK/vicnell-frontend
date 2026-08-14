import type { Proveedor } from './proveedor';

export interface Maquina {
  id?: number;
  proveedor_id: number;
  nombre: string;
  formato_max_ancho: number;
  formato_max_alto: number;
  costo_por_millar: number;
  requiere_placas: boolean;
  costo_por_placa: number;
  proveedor?: Proveedor;
}