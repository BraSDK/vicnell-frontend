import type { Proveedor } from './proveedor';
import type { Material } from './materiales';

export type TipoFormatoCorte = 'pliego' | 'corte';

export interface FormatoCortePrecio {
  id?: number;
  formato_corte_id?: number;
  unidad_medida: string;
  cantidad: number;
  precio: number;
  precio_usd?: number | null;
}

export interface FormatoCorte {
  id?: number;
  proveedor_id?: number | null;
  material_id?: number | null;
  servicio_id?: number | null;
  nombre: string;
  tipo: TipoFormatoCorte;
  ancho: number;
  alto: number;
  precios?: FormatoCortePrecio[];
  proveedor?: Proveedor | null;
  material?: Material | null;
}