import React from 'react';
import { useListadoCotizaciones } from '../hooks/useListadoCotizaciones';
import TabsEstado from '../components/cotizaciones/TabsEstado';
import TablaListadoCotizaciones from '../components/cotizaciones/TablaListadoCotizaciones';
import DrawerEstadoCotizacion from '../components/cotizaciones/DrawerEstadoCotizacion';
import ModalVistaPreviaPdf from '../components/cotizaciones/ModalVistaPreviaPdf';
import ModalConfirmacion from '../components/ui/ModalConfirmacion';
import DrawerDetalleCotizacion from '../components/cotizaciones/DrawerDetalleCotizacion';

const ListadoCotizaciones: React.FC = () => {
  const { 
    // 1. Data general
    loading, tabActivo, setTabActivo, cotizacionesFiltradas, contadores,
    
    // 2. Drawer Edición de Estado
    isDrawerOpen, cotizacionSeleccionada, nuevoEstado, setNuevoEstado, nuevoMargen, setNuevoMargen, abrirDrawerEdicion, cerrarDrawer, guardarNuevoEstado, 
    
    // 3. PDFs
    isPdfModalOpen, pdfUrl, manejarPdf, cerrarModalPdf,

    // 4. Modal Config
    modalConfig, cerrarModal,

    // 5. NUEVO: Drawer de Detalles (extraído de tu hook)
    isDrawerDetalleOpen, cotizacionParaDetalle, abrirDrawerDetalle, cerrarDrawerDetalle
  } = useListadoCotizaciones();

  return (
    <div className="fade-in space-y-6">
      
      {/* Encabezado */}
      <div>
        <h2 className="text-2xl font-bold text-gray-900 tracking-tight">Listado de Cotizaciones (Historial)</h2>
        <p className="text-gray-500 text-sm mt-0.5">
          Gestiona, aprueba y visualiza los PDFs de las cotizaciones emitidas a los clientes.
        </p>
      </div>

      {/* TABS DE ESTADO */}
      <TabsEstado 
        tabActivo={tabActivo} 
        setTabActivo={setTabActivo} 
        contadores={contadores} 
      />

      {/* TABLA DE RESULTADOS */}
      <TablaListadoCotizaciones 
        cotizaciones={cotizacionesFiltradas} 
        loading={loading} 
        onEditarEstado={abrirDrawerEdicion} 
        onManejarPdf={manejarPdf}  
        onVerDetalles={abrirDrawerDetalle} 
      />

      {/* --- NUEVO: DRAWER DETALLE --- */}
      <DrawerDetalleCotizacion 
        isOpen={isDrawerDetalleOpen}
        onClose={cerrarDrawerDetalle}
        cotizacion={cotizacionParaDetalle}
        onManejarPdf={manejarPdf} 
      />

      {/* DRAWER EDICIÓN ESTADO */}
      <DrawerEstadoCotizacion
        isOpen={isDrawerOpen}
        onClose={cerrarDrawer}
        cotizacion={cotizacionSeleccionada}
        nuevoEstado={nuevoEstado}
        setNuevoEstado={setNuevoEstado}
        nuevoMargen={nuevoMargen}          
        setNuevoMargen={setNuevoMargen}
        onGuardar={guardarNuevoEstado}
      />

      {/* VISOR PDF */}
      <ModalVistaPreviaPdf 
        isOpen={isPdfModalOpen} 
        onClose={cerrarModalPdf} 
        pdfUrl={pdfUrl} 
      />

      {/* MODALES DE CONFIRMACIÓN / ALERTAS */}
      <ModalConfirmacion 
        isOpen={modalConfig.isOpen}
        onClose={cerrarModal}
        onConfirm={modalConfig.onConfirm} 
        titulo={modalConfig.titulo}
        mensaje={modalConfig.mensaje}
        tipo={modalConfig.tipo}
        textoBoton={modalConfig.textoBoton}
      />

    </div>
  );
};

export default ListadoCotizaciones;