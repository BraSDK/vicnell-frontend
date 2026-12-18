import type { Proveedor } from './proveedor';

export interface MaquinaPlaca {
  id?: number;
  maquina_id?: number;
  tipo: string;
  costo: number;
}

export interface Maquina {
  id?: number;
  proveedor_id: number;
  nombre: string;
  formato_max_ancho: number;
  formato_max_alto: number;
  costo_por_millar: number;
  requiere_placas: boolean;
  placas?: MaquinaPlaca[];
  proveedor?: Proveedor;
}