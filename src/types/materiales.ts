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
  dimensiones: string;
  unidad_medida: string;
  costo_base: string | number;
  material?: Material; // Relación
  proveedor?: any; // Puedes importar tu interfaz Proveedor aquí
}