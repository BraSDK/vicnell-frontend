import React from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { ArrowLeft, Clock, Package, CheckCircle2 } from 'lucide-react';
import { useDetalleOrdenTrabajo } from '../hooks/useDetalleOrdenTrabajo';
import TablaEntregasPorItem from '../components/ordenesTrabajo/TablaEntregasPorItem';
import TablaSeguimientoOT from '../components/ordenesTrabajo/TablaSeguimientoOT';
import DrawerGestionOT from '../components/ordenesTrabajo/DrawerGestionOT';
import ModalConfirmacion from '../components/ui/ModalConfirmacion';

const DetalleOrdenTrabajo: React.FC = () => {
  const { id } = useParams<{ id: string }>(); 
  const navigate = useNavigate();
  
  const { 
    ordenes, loading, resumen, clienteNombre, codigoCotizacion,
      isDrawerOpen, otSeleccionada, abrirDrawerOT, cerrarDrawerOT,
      solicitarActualizacionOT, ejecutarActualizacionOT, 
      actualizarEntregaDetalle,
      modalConfirmacion, cerrarModalConfirmacion
    } = useDetalleOrdenTrabajo(id);

  if (loading) {
    return <div className="p-12 text-center animate-pulse text-gray-500 font-medium">Cargando tablero de seguimiento...</div>;
  }

  return (
    <div className="fade-in space-y-6 max-w-7xl mx-auto">
      
      {/* NAVEGACIÓN Y CABECERA */}
      <div className="flex items-center gap-4 mb-8">
        <button 
          onClick={() => navigate('/ordenes-trabajo')}
          className="p-2 bg-white border border-gray-200 rounded-xl hover:bg-gray-50 text-gray-600 transition-colors shadow-sm"
        >
          <ArrowLeft size={20} />
        </button>
        <div>
          <h2 className="text-2xl font-bold text-gray-900 tracking-tight flex items-center gap-2">
            Proyecto: <span className="text-blue-700">{clienteNombre}</span>
          </h2>
          <p className="text-gray-500 text-sm mt-0.5 font-mono">
            Cotización Origen: {codigoCotizacion}
          </p>
        </div>
      </div>

      {/* TARJETAS DE RESUMEN RÁPIDO */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <div className="bg-white p-5 rounded-2xl border border-gray-200 shadow-sm flex items-center gap-4">
          <div className="p-3 bg-amber-50 text-amber-600 rounded-xl"><Clock size={24} /></div>
          <div>
            <p className="text-xs text-gray-500 font-bold uppercase tracking-wider">Pendientes de Entrega</p>
            <p className="text-2xl font-bold text-gray-900">{resumen.pendientes}</p>
          </div>
        </div>
        <div className="bg-white p-5 rounded-2xl border border-gray-200 shadow-sm flex items-center gap-4">
          <div className="p-3 bg-blue-50 text-blue-600 rounded-xl"><Package size={24} /></div>
          <div>
            <p className="text-xs text-gray-500 font-bold uppercase tracking-wider">Costo Total OTs</p>
            <p className="text-2xl font-bold text-gray-900">S/ {resumen.totalCosto.toFixed(2)}</p>
          </div>
        </div>
        <div className="bg-white p-5 rounded-2xl border border-gray-200 shadow-sm flex items-center gap-4">
          <div className="p-3 bg-emerald-50 text-emerald-600 rounded-xl"><CheckCircle2 size={24} /></div>
          <div>
            <p className="text-xs text-gray-500 font-bold uppercase tracking-wider">Órdenes Completadas</p>
            <p className="text-2xl font-bold text-gray-900">{resumen.completadas}</p>
          </div>
        </div>
      </div>

      {/* TABLA DE SEGUIMIENTO */}
      <div className="bg-white rounded-2xl shadow-sm border border-gray-200 overflow-hidden mt-6">
        <div className="p-5 border-b border-gray-100 bg-gray-50/50 flex justify-between items-center">
          <h3 className="font-bold text-gray-800">Proveedores y Tiempos de Entrega</h3>
        </div>
        
        {ordenes.length === 0 ? (
          <div className="p-8 text-center text-gray-500">No hay órdenes de trabajo para este proyecto.</div>
        ) : (
          <TablaSeguimientoOT ordenes={ordenes} onVerDetalles={abrirDrawerOT}/>
        )}
      </div>

      {/* BLOQUE 2: DETALLE INDIVIDUAL POR MATERIAL / SERVICIO / MÁQUINA */}
      {ordenes.length > 0 && (
        <TablaEntregasPorItem
          ordenes={ordenes}
          onActualizarEntregaDetalle={actualizarEntregaDetalle}
        />
      )}

      {/* Insertamos el Drawer al final */}
      <DrawerGestionOT
        isOpen={isDrawerOpen}
        onClose={cerrarDrawerOT}
        otSeleccionada={otSeleccionada}
        onActualizarEstado={solicitarActualizacionOT}
        onActualizarEntregaDetalle={actualizarEntregaDetalle}
      />

      <ModalConfirmacion 
        isOpen={modalConfirmacion.isOpen}
        onClose={cerrarModalConfirmacion}
        onConfirm={ejecutarActualizacionOT}
        titulo={modalConfirmacion.titulo}
        mensaje={modalConfirmacion.mensaje}
        tipo={modalConfirmacion.tipo}
        textoBoton={modalConfirmacion.textoBoton}
      />

    </div>
  );
};

export default DetalleOrdenTrabajo;