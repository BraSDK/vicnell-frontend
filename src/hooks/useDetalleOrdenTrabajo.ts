import { useState, useEffect, useCallback, useMemo } from 'react';
import { OrdenTrabajoService } from '../services/ordenTrabajoService';

export const useDetalleOrdenTrabajo = (cotizacionId: string | undefined) => {
  const [ordenes, setOrdenes] = useState<any[]>([]);
  const [loading, setLoading] = useState<boolean>(true);
  
  const [isDrawerOpen, setIsDrawerOpen] = useState(false);
  const [otSeleccionada, setOtSeleccionada] = useState<any | null>(null);

  // NUEVO: Estado para el modal de confirmación
  const [modalConfirmacion, setModalConfirmacion] = useState<{
    isOpen: boolean;
    titulo: string;
    mensaje: string;
    tipo: "success" | "error" | "warning" | "info";
    textoBoton: string;
    idOtPendiente: number | null;
    estadoPendiente: string;
  }>({
    isOpen: false,
    titulo: '',
    mensaje: '',
    tipo: 'info',
    textoBoton: '',
    idOtPendiente: null,
    estadoPendiente: ''
  });

  const abrirDrawerOT = (ot: any) => {
    setOtSeleccionada(ot);
    setIsDrawerOpen(true);
  };

  const cerrarDrawerOT = () => {
    setIsDrawerOpen(false);
    setOtSeleccionada(null);
  };

  // Esta función ahora solo abre el modal
  const solicitarActualizacionOT = (id: number, estado: string) => {
    setModalConfirmacion({
      isOpen: true,
      titulo: '¿Confirmar Pago/Entrega?',
      mensaje: 'Estás a punto de marcar esta Orden de Trabajo como completada. Esta acción no se puede deshacer.',
      tipo: 'warning',
      textoBoton: 'Sí, confirmar pago',
      idOtPendiente: id,
      estadoPendiente: estado
    });
  };

  // Esta función es la que realmente va al backend
  const ejecutarActualizacionOT = async () => {
    const { idOtPendiente, estadoPendiente } = modalConfirmacion;
    if (!idOtPendiente) return;

    try {
      await OrdenTrabajoService.actualizarEstado(idOtPendiente, estadoPendiente);
      
      setModalConfirmacion(prev => ({ ...prev, isOpen: false }));
      cerrarDrawerOT();
      await cargarOrdenes(); 
      
    } catch (error) {
      console.error(`Error al actualizar OT:`, error);
      alert("Hubo un problema al intentar actualizar el estado.");
      setModalConfirmacion(prev => ({ ...prev, isOpen: false }));
    }
  };

  const cerrarModalConfirmacion = () => {
    setModalConfirmacion(prev => ({ ...prev, isOpen: false }));
  };

  const actualizarEstadoOT = async (id: number, estado: string) => {
    try {
      // 1. Llamamos al backend para actualizar
      await OrdenTrabajoService.actualizarEstado(id, estado);
      
      // 2. Cerramos el cajón flotante
      cerrarDrawerOT();
      
      // 3. Refrescamos los datos para que el UI (tarjetas y tabla) reaccione
      await cargarOrdenes(); 
      
      // Opcional: Aquí podrías disparar un toast de éxito si usas react-hot-toast o sonner
      // toast.success("Orden marcada como pagada");
      
    } catch (error) {
      console.error(`Error al actualizar OT ${id}:`, error);
      alert("Hubo un problema al intentar actualizar el estado.");
    }
  };

  const cargarOrdenes = useCallback(async () => {
    if (!cotizacionId) return;
    try {
      setLoading(true);
      const data = await OrdenTrabajoService.listarPorCotizacion(cotizacionId);
      setOrdenes(data);
    } catch (error) {
      console.error("Error al cargar detalles de la OT:", error);
    } finally {
      setLoading(false);
    }
  }, [cotizacionId]);

  useEffect(() => {
    cargarOrdenes();
  }, [cargarOrdenes]);

  // Cálculos para las tarjetas de resumen superior
  const resumen = useMemo(() => {
    let totalCosto = 0;
    let pendientes = 0;
    let completadas = 0;

    ordenes.forEach(ot => {
      totalCosto += Number(ot.total_costo_ot);
      if (ot.estado_compra === 'pendiente') {
        pendientes += 1;
      } else {
        completadas += 1; // Pagado o Cancelado
      }
    });

    return { totalCosto, pendientes, completadas };
  }, [ordenes]);

  return {
    ordenes,
    loading,
    resumen,
    clienteNombre: ordenes[0]?.cotizacion?.cliente?.razon_social || 'Cargando...',
    codigoCotizacion: ordenes[0]?.cotizacion?.codigo_cotizacion || '...',
    isDrawerOpen, otSeleccionada, abrirDrawerOT, cerrarDrawerOT, solicitarActualizacionOT, ejecutarActualizacionOT, modalConfirmacion, cerrarModalConfirmacion
  };
};