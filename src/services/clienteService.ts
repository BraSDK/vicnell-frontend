// src/services/clienteService.ts
import api from '@/api/axios'; // Tu instancia de axios configurada
import type{ Cliente } from '../types/cliente'; // Tu interfaz

export const ClienteService = {
  obtenerTodos: async () => {
    const response = await api.get('/clientes');
    // Normalizamos la respuesta aquí, no en el hook
    return Array.isArray(response.data) ? response.data : response.data?.data || [];
  },

  crear: async (cliente: Cliente) => {
    const response = await api.post('/clientes', cliente);
    return response.data;
  },

  actualizar: async (id: number, cliente: Cliente) => {
    const response = await api.put(`/clientes/${id}`, cliente);
    return response.data;
  },

  eliminar: async (id: number) => {
    const response = await api.delete(`/clientes/${id}`);
    return response.data;
  }
};