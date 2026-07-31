import { useState, useEffect, useCallback } from 'react';
import api from '../api/axios';
import type { Cliente } from '../types/cliente';
import type { Proveedor } from '../types/proveedor';
import type { ItemCatalogo } from '../types/itemCatalogo';
import type { Cotizacion } from '../types/cotizacion';

export interface DashboardMetrics {
  totalClientes: number;
  totalProveedores: number;
  totalItems: number;
  cotizacionesPendientes: number;
  montoTotalCotizado: number;
}

export const useDashboard = () => {
  const [metricas, setMetricas] = useState<DashboardMetrics>({
    totalClientes: 0,
    totalProveedores: 0,
    totalItems: 0,
    cotizacionesPendientes: 0,
    montoTotalCotizado: 0,
  });
  const [cotizacionesRecientes, setCotizacionesRecientes] = useState<Cotizacion[]>([]);
  const [loading, setLoading] = useState<boolean>(true);

  const cargarDatosDashboard = useCallback(async () => {
    try {
      setLoading(true);
      // Petición en paralelo a todos los módulos activos de nuestro sistema
      const [resClientes, resProveedores, resItems, resCotizaciones] = await Promise.all([
        api.get('/clientes').catch(() => ({ data: [] })),
        api.get('/proveedores').catch(() => ({ data: [] })),
        api.get('/items-catalogo').catch(() => ({ data: [] })),
        api.get('/cotizaciones').catch(() => ({ data: [] })),
      ]);

      const clientes: Cliente[] = Array.isArray(resClientes.data) ? resClientes.data : (resClientes.data as any)?.data || [];
      const proveedores: Proveedor[] = Array.isArray(resProveedores.data) ? resProveedores.data : (resProveedores.data as any)?.data || [];
      const items: ItemCatalogo[] = Array.isArray(resItems.data) ? resItems.data : (resItems.data as any)?.data || [];
      const cotizaciones: Cotizacion[] = Array.isArray(resCotizaciones.data) ? resCotizaciones.data : (resCotizaciones.data as any)?.data || [];

      // Cálculos matemáticos para las tarjetas KPI
      const pendientes = cotizaciones.filter(c => c.estado === 'espera');
      const montoTotal = cotizaciones.reduce((acc, curr) => acc + Number(curr.precio_escala_38 || 0), 0);

      setMetricas({
        totalClientes: clientes.length,
        totalProveedores: proveedores.length,
        totalItems: items.length,
        cotizacionesPendientes: pendientes.length,
        montoTotalCotizado: montoTotal,
      });

      // Tomamos las últimas 5 cotizaciones para la tabla de actividad
      setCotizacionesRecientes(cotizaciones.slice(-5).reverse());
    } catch (error) {
      console.error('Error al sincronizar el Dashboard:', error);
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    cargarDatosDashboard();
  }, [cargarDatosDashboard]);

  return { metricas, cotizacionesRecientes, loading, recargar: cargarDatosDashboard };
};