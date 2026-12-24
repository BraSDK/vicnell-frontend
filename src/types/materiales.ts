import type { Proveedor } from './proveedor';
import type { Maquina } from './maquina';

export interface TipoMaterial {
  id?: number;
  nombre: string;
}

export interface Material {
  id?: number;
  tipo_material_id: number;
  nombre: string;
  tipo?: TipoMaterial;
}

export interface MedidaMaterial {
  id?: number;
  material_id: number;
  proveedor_id: number;
  ancho_cm: number;
  alto_cm: number;
  maquina_id?: number | null;
  pdf_corte_base?: string | File | null;
  material?: Material;
  proveedor?: Proveedor;
  maquina?: Maquina;
}