import { useState, useEffect, useMemo, useCallback } from 'react';
import { CotizacionService } from '../services/cotizacionService';

export type TabEstado = 'pendiente' | 'en_proceso' | 'rechazado';

export const useCotizacionesData = () => {
  const [cotizaciones, setCotizaciones] = useState<any[]>([]);
  const [loading, setLoading] = useState<boolean>(true);
  const [tabActivo, setTabActivo] = useState<TabEstado>('pendiente');

  const cargarCotizaciones = useCallback(async () => {
    try {
      setLoading(true);
      const data = await CotizacionService.obtenerTodas();
      setCotizaciones(data);
    } catch (error) {
      console.error("Error al cargar el historial de cotizaciones:", error);
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    cargarCotizaciones();
  }, [cargarCotizaciones]);

  const cotizacionesFiltradas = useMemo(() => {
    return cotizaciones.filter(c => c.estado === tabActivo);
  }, [cotizaciones, tabActivo]);

  const contadores = useMemo(() => {
    return {
      pendiente: cotizaciones.filter(c => c.estado === 'pendiente').length,
      en_proceso: cotizaciones.filter(c => c.estado === 'en_proceso').length,
      rechazado: cotizaciones.filter(c => c.estado === 'rechazado').length,
    };
  }, [cotizaciones]);

  return { loading, tabActivo, setTabActivo, cotizacionesFiltradas, contadores, cargarCotizaciones };
};