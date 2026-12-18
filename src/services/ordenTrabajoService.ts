import api from '../api/axios';

export const OrdenTrabajoService = {
  listarTodas: async (page: number = 1, perPage: number = 20) => {
    const response = await api.get('/orden-trabajos', {
      params: { page, perPage: perPage },
    }); 
    return Array.isArray(response.data) ? response.data : response.data?.data || [];
  },

  listarPorCotizacion: async (cotizacionId: string | number) => {
    const response = await api.get(`/orden-trabajos?cotizacion_id=${cotizacionId}`);
    return Array.isArray(response.data) ? response.data : response.data?.data || [];
  },

  obtenerPorId: async (id: number) => {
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
  },

  actualizarEntregaDetalle: async (
    detalleId: number,
    estado_entrega: 'pendiente' | 'entregado'
  ) => {
    try {
      const response = await api.patch(`/orden-trabajo-detalles/${detalleId}/entrega`, {
        estado_entrega
      });
      return response.data;
    } catch (error) {
      console.error("Error en actualizarEntregaDetalle:", error);
      throw error;
    }
  }
};