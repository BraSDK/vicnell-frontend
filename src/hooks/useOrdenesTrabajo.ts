import { useState, useEffect, useMemo } from 'react';
import { OrdenTrabajoService } from '../services/ordenTrabajoService';

export const useOrdenesTrabajo = () => {
  const [ordenesRaw, setOrdenesRaw] = useState<any[]>([]);
  const [loading, setLoading] = useState<boolean>(true);

  useEffect(() => {
    const cargarOrdenes = async () => {
      try {
        setLoading(true);
        const data = await OrdenTrabajoService.listarTodas();
        setOrdenesRaw(data);
      } catch (error) {
        console.error("Error al cargar las Órdenes de Trabajo:", error);
      } finally {
        setLoading(false);
      }
    };
    cargarOrdenes();
  }, []);

  // Agrupamos las órdenes individuales por Cotización para crear las Tarjetas
  const cotizacionesAgrupadas = useMemo(() => {
    const grupos = ordenesRaw.reduce((acc: any, ot: any) => {
      const cotId = ot.cotizacion?.id;
      if (!cotId) return acc;

      if (!acc[cotId]) {
        acc[cotId] = {
          cotizacion_id: cotId,
          codigo_cotizacion: ot.cotizacion.codigo_cotizacion,
          cliente_nombre: ot.cotizacion.cliente?.razon_social || 'Cliente Desconocido',
          fecha_aprobacion: ot.created_at,
          ordenes: [],
          total_costo_ot: 0,
          ots_completadas: 0, // Para la barra de progreso
        };
      }

      acc[cotId].ordenes.push(ot);
      acc[cotId].total_costo_ot += Number(ot.total_costo_ot);
      
      // Si ya está pagado o cancelado, lo contamos como "procesado/completado"
      if (ot.estado_compra !== 'pendiente') {
        acc[cotId].ots_completadas += 1;
      }

      return acc;
    }, {});

    return Object.values(grupos).reverse(); // Reverse para mostrar los más recientes primero
  }, [ordenesRaw]);

  return {
    loading,
    cotizacionesAgrupadas
  };
};