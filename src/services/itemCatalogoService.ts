import api from '../api/axios';
import type { ItemCatalogo } from '../types/itemCatalogo';

export const ItemCatalogoService = {
  obtenerTodos: async () => {
    const response = await api.get('/items-catalogo');
    return Array.isArray(response.data) ? response.data : response.data?.data || [];
  },

  crear: async (item: ItemCatalogo) => {
    const response = await api.post('/items-catalogo', item);
    return response.data;
  },

  actualizar: async (id: number, item: ItemCatalogo) => {
    const response = await api.put(`/items-catalogo/${id}`, item);
    return response.data;
  },

  obtenerHistorial: async (id: number) => {
    const response = await api.get(`/items-catalogo/${id}/historial`);
    return response.data;
  }
};