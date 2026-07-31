// src/services/proveedorService.ts
import api from '@/api/axios'; // Asegúrate de que la ruta apunte a tu archivo axios
// import { Proveedor } from '../interfaces/proveedor.interface';

export const ProveedorService = {
  obtenerTodos: async () => {
    const response = await api.get('/proveedores');
    return Array.isArray(response.data) ? response.data : (response.data as any)?.data || [];
  },

  crear: async (proveedor: any) => {
    const response = await api.post('/proveedores', proveedor);
    return response.data;
  },

  actualizar: async (id: number, proveedor: any) => {
    const response = await api.put(`/proveedores/${id}`, proveedor);
    return response.data;
  },

  eliminar: async (id: number) => {
    const response = await api.delete(`/proveedores/${id}`);
    return response.data;
  }
};