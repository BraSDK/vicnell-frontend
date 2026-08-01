// src/services/ServicioService.ts
import api from '../api/axios';
import type { Servicio } from '../types/servicio';

export const ServicioService = {
  obtenerTodos: async () => {
    const response = await api.get('/servicios');
    // Normalizamos la respuesta para garantizar que siempre devolvemos un array
    return Array.isArray(response.data) ? response.data : response.data?.data || [];
  },

  crear: async (servicio: Servicio) => {
    const response = await api.post('/servicios', servicio);
    return response.data;
  },

  actualizar: async (id: number, servicio: Servicio) => {
    const response = await api.put(`/servicios/${id}`, servicio);
    return response.data;
  },

  eliminar: async (id: number) => {
    const response = await api.delete(`/servicios/${id}`);
    return response.data;
  },

  // Endpoint específico para ver la fluctuación de costos en los servicios
  obtenerHistorial: async (id: number) => {
    const response = await api.get(`/servicios/${id}/historial`);
    return Array.isArray(response.data) ? response.data : response.data?.data || [];
  }
};