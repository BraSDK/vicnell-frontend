import api from '../api/axios';
import type { Maquina } from '../types/maquina';

export const MaquinaService = {
  obtenerTodas: async () => {
    // Asegúrate de que este endpoint exista en tu backend de Laravel (ej. Route::get('maquinas', ...))
    const response = await api.get('/maquinas');
    return Array.isArray(response.data) ? response.data : response.data?.data || [];
  },

  // Si en un futuro necesitas el resto del CRUD para las máquinas:
  crear: async (maquina: Maquina) => {
    const response = await api.post('/maquinas', maquina);
    return response.data;
  },

  actualizar: async (id: number, maquina: Maquina) => {
    const response = await api.put(`/maquinas/${id}`, maquina);
    return response.data;
  },

  eliminar: async (id: number) => {
    const response = await api.delete(`/maquinas/${id}`);
    return response.data;
  }
};