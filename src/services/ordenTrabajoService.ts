import api from '../api/axios';

export const OrdenTrabajoService = {
  listarTodas: async () => {
    // Cambiado de /ordenes-trabajos a /orden-trabajos
    const response = await api.get('/orden-trabajos'); 
    return Array.isArray(response.data) ? response.data : response.data?.data || [];
  },

  listarPorCotizacion: async (cotizacionId: string | number) => {
    // Cambiado de /ordenes-trabajos a /orden-trabajos
    const response = await api.get(`/orden-trabajos?cotizacion_id=${cotizacionId}`);
    return Array.isArray(response.data) ? response.data : response.data?.data || [];
  },

  obtenerPorId: async (id: number) => {
    // Cambiado de /ordenes-trabajos a /orden-trabajos
    const response = await api.get(`/orden-trabajos/${id}`);
    return response.data;
  },

  actualizarEstado: async (id: number, estado_compra: string) => {
    try {
      const response = await api.patch(`/orden-trabajo/${id}/estado`, {
        estado_compra
      });
      return response.data;
    } catch (error) {
      console.error("Error en actualizarEstado:", error);
      throw error;
    }
  }
  
};