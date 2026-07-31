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
    codigo_cotizacion?: string; // Ej: COT-2026-001 (si Laravel lo genera)
    fecha_emision: string;
    tiempo_entrega_dias: number;
    estado: 'espera' | 'aprobado' | 'rechazado';
    
    // Totales calculados automáticamente
    costo_total_proveedores: number; 
    precio_escala_33: number;
    precio_escala_38: number;
    precio_escala_43: number;
    
    // Relaciones opcionales que vienen del backend
    cliente?: Cliente;
    detalles: CotizacionDetalle[];
    created_at?: string;
    updated_at?: string;
}
