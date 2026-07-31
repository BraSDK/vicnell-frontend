// src/services/catalogoMaterialesService.ts
import api from '../api/axios';
import type { TipoMaterial } from '../types/materiales';

export const TipoMaterialService = {
  obtenerTodos: async () => {
    const response = await api.get('/tipos-materiales');
    return Array.isArray(response.data) ? response.data : response.data?.data || [];
  },

  crear: async (tipo: TipoMaterial) => {
    const response = await api.post('/tipos-materiales', tipo);
    return response.data;
  },

  actualizar: async (id: number, tipo: TipoMaterial) => {
    const response = await api.put(`/tipos-materiales/${id}`, tipo);
    return response.data;
  },

  eliminar: async (id: number) => {
    const response = await api.delete(`/tipos-materiales/${id}`);
    return response.data;
  }
};