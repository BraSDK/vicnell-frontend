import api from '../api/axios';
import type { MedidaMaterial } from '../types/materiales';

export const MedidaMaterialService = {
  obtenerTodos: async () => {
    const response = await api.get('/medidas-materiales');
    return Array.isArray(response.data) ? response.data : response.data?.data || [];
  },

  crear: async (medida: MedidaMaterial) => {
    const response = await api.post('/medidas-materiales', medida);
    return response.data;
  },

  actualizar: async (id: number, medida: MedidaMaterial) => {
    const response = await api.put(`/medidas-materiales/${id}`, medida);
    return response.data;
  },

  eliminar: async (id: number) => {
    const response = await api.delete(`/medidas-materiales/${id}`);
    return response.data;
  },

  // Endpoint extra específico para esta tabla (Historial de Precios)
  obtenerHistorial: async (id: number) => {
    const response = await api.get(`/medidas-materiales/${id}/historial`);
    return Array.isArray(response.data) ? response.data : response.data?.data || [];
  }
};