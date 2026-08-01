import { useState, useEffect, useCallback } from 'react';
import api from '../api/axios';
import type { Cliente } from '../types/cliente';
import type { Proveedor } from '../types/proveedor';
import type { Cotizacion } from '../types/cotizacion';

export interface DashboardMetrics {
  totalClientes: number;
  totalProveedores: number;
  ordenesPendientes: number; // CAMBIO: Reemplaza a totalItems
  cotizacionesPendientes: number;
  montoTotalCotizado: number;
}

export const useDashboard = () => {
  const [metricas, setMetricas] = useState<DashboardMetrics>({
    totalClientes: 0,
    totalProveedores: 0,
    ordenesPendientes: 0,
    cotizacionesPendientes: 0,
    montoTotalCotizado: 0,
  });
  const [cotizacionesRecientes, setCotizacionesRecientes] = useState<Cotizacion[]>([]);
  const [loading, setLoading] = useState<boolean>(true);

  const cargarDatosDashboard = useCallback(async () => {
    try {
      setLoading(true);
      // CAMBIO: Cambiamos items-catalogo por ordenes-trabajos
      const [resClientes, resProveedores, resCotizaciones, resOrdenes] = await Promise.all([
        api.get('/clientes').catch(() => ({ data: [] })),
        api.get('/proveedores').catch(() => ({ data: [] })),
        api.get('/cotizaciones').catch(() => ({ data: [] })),
        api.get('/ordenes-trabajos').catch(() => ({ data: [] })),
      ]);

      const clientes: Cliente[] = Array.isArray(resClientes.data) ? resClientes.data : (resClientes.data as any)?.data || [];
      const proveedores: Proveedor[] = Array.isArray(resProveedores.data) ? resProveedores.data : (resProveedores.data as any)?.data || [];
      const cotizaciones: Cotizacion[] = Array.isArray(resCotizaciones.data) ? resCotizaciones.data : (resCotizaciones.data as any)?.data || [];
      
      // Extraemos las órdenes (asumiendo que tu endpoint devuelve un array)
      const ordenesRaw = Array.isArray(resOrdenes.data) ? resOrdenes.data : (resOrdenes.data as any)?.data || [];

      // NUEVOS CÁLCULOS MATEMÁTICOS
      const cotPendientes = cotizaciones.filter(c => c.estado === 'pendiente');
      const otsPendientes = ordenesRaw.filter((o: any) => o.estado_compra === 'pendiente');
      
      // Cálculo dinámico del total proyectado según el margen que tenga activo cada cotización
      const montoTotal = cotizaciones.reduce((acc, curr: any) => {
        const margenActivo = curr.margen_aplicado || 3;
        const totalVenta = curr[`total_margen_${margenActivo}`] || 0;
        return acc + Number(totalVenta);
      }, 0);

      setMetricas({
        totalClientes: clientes.length,
        totalProveedores: proveedores.length,
        ordenesPendientes: otsPendientes.length,
        cotizacionesPendientes: cotPendientes.length,
        montoTotalCotizado: montoTotal,
      });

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