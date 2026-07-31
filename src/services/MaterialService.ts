import api from '../api/axios';
import type { Material } from '../types/materiales';

export const MaterialService = {
  obtenerTodos: async () => {
    const response = await api.get('/materiales');
    return Array.isArray(response.data) ? response.data : response.data?.data || [];
  },

  crear: async (material: Material) => {
    const response = await api.post('/materiales', material);
    return response.data;
  },

  actualizar: async (id: number, material: Material) => {
    const response = await api.put(`/materiales/${id}`, material);
    return response.data;
  },

  eliminar: async (id: number) => {
    const response = await api.delete(`/materiales/${id}`);
    return response.data;
  }
};