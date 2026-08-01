// src/services/cotizacionService.ts
import api from '../api/axios';

export const CotizacionService = {
  // Enviar y guardar la cotización en el backend
  crear: async (payload: any) => {
    const response = await api.post('/cotizaciones', payload);
    return response.data;
  },

  // (Preparado para cuando hagamos la vista de Listar Cotizaciones)
  obtenerTodas: async () => {
    const response = await api.get('/cotizaciones');
    return Array.isArray(response.data) ? response.data : response.data?.data || [];
  },

  obtenerPorId: async (id: number) => {
    const response = await api.get(`/cotizaciones/${id}`);
    return response.data;
  },

  actualizarEstado: async (id: number, estado: string) => {
    const response = await api.patch(`/cotizaciones/${id}/estado`, { estado });
    return response.data;
  },

  actualizarMargen: async (id: number, margen_aplicado: number) => {
    const response = await api.patch(`/cotizaciones/${id}/margen`, { margen_aplicado });
    return response.data;
  },

  obtenerPdf: async (id: number) => {
    const response = await api.get(`/cotizaciones/${id}/pdf`, {
      responseType: 'blob', // IMPORTANTÍSIMO para recibir archivos
    });
    return response.data; // Retorna el Blob
  }
};