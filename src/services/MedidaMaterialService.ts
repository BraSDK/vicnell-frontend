import api from '../api/axios';
import type { MedidaMaterial } from '../types/materiales';

export const MedidaMaterialService = {
  obtenerTodos: async () => {
    const response = await api.get('/medidas-materiales');
    return Array.isArray(response.data) ? response.data : response.data?.data || [];
  },

  crear: async (medida: MedidaMaterial | FormData) => {
    // CORRECCIÓN: Configuramos las cabeceras si es un FormData
    const config = medida instanceof FormData 
      ? { headers: { 'Content-Type': 'multipart/form-data' } } 
      : {};
      
    const response = await api.post('/medidas-materiales', medida, config);
    return response.data;
  },

  actualizar: async (id: number, medida: MedidaMaterial | FormData) => {
    // Si estamos enviando un FormData (archivos), Laravel requiere que sea por POST
    if (medida instanceof FormData) {
      const response = await api.post(`/medidas-materiales/${id}`, medida);
      return response.data;
    } else {
      // Si es un JSON normal (sin archivos), usamos PUT
      const response = await api.put(`/medidas-materiales/${id}`, medida);
      return response.data;
    }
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