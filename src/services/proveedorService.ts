import api from '@/api/axios';
import type { Proveedor, TipoProveedor } from '../types/proveedor';

export const ProveedorService = {
  obtenerTodos: async (tipo?: TipoProveedor): Promise<Proveedor[]> => {
    const params = tipo ? { tipo } : undefined;
    const response = await api.get('/proveedores', { params });
    return Array.isArray(response.data) ? response.data : (response.data as any)?.data || [];
  },

  crear: async (proveedor: Proveedor) => {
    const response = await api.post('/proveedores', proveedor);
    return response.data;
  },

  actualizar: async (id: number, proveedor: Partial<Proveedor>) => {
    const response = await api.put(`/proveedores/${id}`, proveedor);
    return response.data;
  },

  eliminar: async (id: number) => {
    const response = await api.delete(`/proveedores/${id}`);
    return response.data;
  },
};