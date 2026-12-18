import { useState, useEffect, useMemo, useCallback } from 'react';
import { OrdenTrabajoService } from '../services/ordenTrabajoService';

export const useOrdenesTrabajo = (perPage: number = 20) => {
  const [cotizacionesRaw, setCotizacionesRaw] = useState<any[]>([]);
  const [loading, setLoading] = useState<boolean>(true);

  const [page, setPage] = useState<number>(1);
  const [lastPage, setLastPage] = useState<number>(1);
  const [total, setTotal] = useState<number>(0);
  const [from, setFrom] = useState<number>(0);
  const [to, setTo] = useState<number>(0);

  const cargarOrdenes = useCallback(async (paginaActual: number) => {
    try {
      setLoading(true);
      const res = await OrdenTrabajoService.listarTodas(paginaActual, perPage);

      const lista = Array.isArray(res) ? res : res?.data || [];
      setCotizacionesRaw(lista);
      setPage(res?.current_page ?? paginaActual);
      setLastPage(res?.last_page ?? 1);
      setTotal(res?.total ?? lista.length);
      setFrom(res?.from ?? (lista.length > 0 ? 1 : 0));
      setTo(res?.to ?? lista.length);
    } catch (error) {
      console.error('Error al cargar las Órdenes de Trabajo:', error);
    } finally {
      setLoading(false);
    }
  }, [perPage]);

  useEffect(() => {
    cargarOrdenes(page);
  }, [page, cargarOrdenes]);

  const cotizacionesAgrupadas = useMemo(() => {
    return cotizacionesRaw.map((cot: any) => {
      const ordenes = cot.ordenes_trabajo || cot.ordenesTrabajo || [];
      const totalCostoOt = ordenes.reduce(
        (sum: number, ot: any) => sum + Number(ot.total_costo_ot || 0),
        0
      );
      const otsCompletadas = ordenes.filter(
        (ot: any) => ot.estado_compra !== 'pendiente'
      ).length;

      return {
        cotizacion_id: cot.id,
        codigo_cotizacion: cot.codigo_cotizacion,
        cliente_nombre: cot.cliente?.razon_social || 'Cliente Desconocido',
        fecha_aprobacion: ordenes[0]?.created_at || cot.updated_at || cot.created_at,
        ordenes,
        total_costo_ot: totalCostoOt,
        ots_completadas: otsCompletadas,
      };
    });
  }, [cotizacionesRaw]);

  return {
    loading,
    cotizacionesAgrupadas,
    page,
    setPage,
    lastPage,
    total,
    from,
    to,
  };
};