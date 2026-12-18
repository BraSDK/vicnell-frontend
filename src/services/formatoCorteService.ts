import api from '../api/axios'; // Ajusta la ruta a tu instancia de Axios
import type { FormatoCorte, TipoFormatoCorte } from '../types/formatoCorte';

export const FormatoCorteService = {
  obtenerTodos: async (tipo?: TipoFormatoCorte): Promise<FormatoCorte[]> => {
    const params = tipo ? { tipo } : {};
    const { data } = await api.get<FormatoCorte[]>('/formatos-corte', { params });
    return data;
  },

  crear: async (formato: FormatoCorte): Promise<FormatoCorte> => {
    const { data } = await api.post<FormatoCorte>('/formatos-corte', formato);
    return data;
  },

  actualizar: async (id: number, formato: Partial<FormatoCorte>): Promise<FormatoCorte> => {
    const { data } = await api.put<FormatoCorte>(`/formatos-corte/${id}`, formato);
    return data;
  },

  eliminar: async (id: number): Promise<void> => {
    await api.delete(`/formatos-corte/${id}`);
  },
};