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
  tipo?: TipoMaterial; // Relación cargada desde Laravel
}

export interface MedidaMaterial {
  id?: number;
  material_id: number;
  proveedor_id: number;
  
  // Nuevos campos matemáticos y de archivos
  ancho_cm: number; // <-- Vuelve a ser number
  alto_cm: number;  // <-- Vuelve a ser number
  maquina_id?: number | null;
  
  // El PDF puede ser el string de la BD, un archivo File nuevo o nulo
  pdf_corte_base?: string | File | null; 
  
  unidad_medida: string;
  costo_base: string | number;
  
  // Relaciones
  material?: Material;
  proveedor?: Proveedor; 
  maquina?: Maquina;
}