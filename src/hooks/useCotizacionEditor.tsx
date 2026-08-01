import { useState } from 'react';
import { CotizacionService } from '../services/cotizacionService';
import type { TabEstado } from './useCotizacionesData';

export const useCotizacionEditor = (cargarCotizaciones: () => Promise<void>) => {
  const [isDrawerOpen, setIsDrawerOpen] = useState(false);
  const [cotizacionSeleccionada, setCotizacionSeleccionada] = useState<any | null>(null);
  const [nuevoEstado, setNuevoEstado] = useState<TabEstado>('pendiente');
  const [nuevoMargen, setNuevoMargen] = useState<number>(3);

  const [modalConfig, setModalConfig] = useState<any>({
    isOpen: false, titulo: '', mensaje: '', tipo: 'success'
  });

  const cerrarModal = () => setModalConfig((prev: any) => ({ ...prev, isOpen: false }));

  const abrirDrawerEdicion = (cotizacion: any) => {
    setCotizacionSeleccionada(cotizacion);
    setNuevoEstado(cotizacion.estado);
    setNuevoMargen(cotizacion.margen_aplicado || 3);
    setIsDrawerOpen(true);
  };

  const cerrarDrawer = () => {
    setIsDrawerOpen(false);
    setCotizacionSeleccionada(null);
  };

  const ejecutarActualizacion = async () => {
    cerrarModal();
    try {
      await Promise.all([
        CotizacionService.actualizarEstado(cotizacionSeleccionada.id, nuevoEstado),
        CotizacionService.actualizarMargen(cotizacionSeleccionada.id, nuevoMargen)
      ]);
      
      await cargarCotizaciones(); 
      cerrarDrawer();
      
      setModalConfig({
        isOpen: true, titulo: '¡Actualizado!', mensaje: 'El estado se ha actualizado correctamente.',
        tipo: 'success', textoBoton: 'Aceptar', onConfirm: undefined 
      });
    } catch (error) {
      console.error("Error al actualizar:", error);
      setModalConfig({
        isOpen: true, titulo: 'Error', mensaje: 'Hubo un problema al actualizar el estado.',
        tipo: 'error', textoBoton: 'Entendido', onConfirm: undefined
      });
    }
  };

  const guardarNuevoEstado = () => {
    if (!cotizacionSeleccionada) return;
    if (nuevoEstado === 'en_proceso' && cotizacionSeleccionada.estado !== 'en_proceso') {
      setModalConfig({
        isOpen: true, titulo: '¿Aprobar Cotización?',
        mensaje: 'Esta acción generará automáticamente las Órdenes de Trabajo. No se puede deshacer.',
        tipo: 'warning', textoBoton: 'Sí, Aprobar', onConfirm: ejecutarActualizacion
      });
      return; 
    }
    ejecutarActualizacion();
  };

  return {
    isDrawerOpen, cotizacionSeleccionada, nuevoEstado, setNuevoEstado, nuevoMargen, setNuevoMargen,
    abrirDrawerEdicion, cerrarDrawer, guardarNuevoEstado, modalConfig, cerrarModal
  };
};