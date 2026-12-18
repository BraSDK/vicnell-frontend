import type { Cliente } from './cliente';

export interface CotizacionDetalle {
  id?: number;
  cotizacion_id?: number;
  items_catalogo_id: number;
  nombre_item?: string; // Para mostrar en la tabla del front
  cantidad: number;
  costo_unitario: number; // Lo que te cuesta el proveedor
  subtotal_costo: number; // cantidad * costo_unitario
}

export interface Cotizacion {
    id?: number;
    cliente_id: string | number;
    codigo_cotizacion?: string; 
    fecha_emision: string;
    tiempo_entrega_dias: number;
    estado: 'pendiente' | 'en_proceso' | 'rechazado';
    
    // --- NUEVAS VARIABLES DE MÁRGENES ---
    margen_aplicado?: number; 
    total_costo_base?: number; 
    porcentaje_margen_1?: number;
    total_margen_1?: number;
    porcentaje_margen_2?: number;
    total_margen_2?: number;
    porcentaje_margen_3?: number;
    total_margen_3?: number;
    // ------------------------------------
    
    // Relaciones opcionales que vienen del backend
    cliente?: Cliente;
    detalles: CotizacionDetalle[];
    created_at?: string;
    updated_at?: string;
}

export interface ItemUnificado {
  unique_id: string; // ej: "medida_material-5" o "servicio-2"
  id: number;
  tipo_item: 'medida_material' | 'servicio';
  nombre: string;
  costo_base: number;
  proveedor_id: number;
}

export interface CotizacionDetallePolimorfico {
  unique_id: string;
  tipo_item: 'medida_material' | 'servicio' | 'maquina';
  item_id: number;
  nombre_item: string;
  formato?: string;
  material?: string;
  impresion?: string;
  acabados?: string;
  unidad_medida?: string;
  cantidad: number;
  costo_unitario: number;
  subtotal_costo: number;
}