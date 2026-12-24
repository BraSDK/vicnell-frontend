export type TipoProveedor = 'material' | 'impresion' | 'ambos';

export interface Proveedor {
  id?: number;
  razon_social: string;
  ruc: string;
  nombre_contacto: string | null;
  correo: string | null;
  telefono: string | null;
  dias_promedio_entrega: number;
  tipo_proveedor: TipoProveedor;
  created_at?: string;
  updated_at?: string;
}