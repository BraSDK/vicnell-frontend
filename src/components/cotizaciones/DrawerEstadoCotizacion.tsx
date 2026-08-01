import React from 'react';
import { createPortal } from 'react-dom';
import type { TabEstado } from '../../hooks/useCotizacionesData';

interface Props {
  isOpen: boolean;
  onClose: () => void;
  cotizacion: any;
  nuevoEstado: TabEstado;
  setNuevoEstado: (estado: TabEstado) => void;
  // --- NUEVAS PROPS PARA EL MARGEN ---
  nuevoMargen: number;
  setNuevoMargen: (margen: number) => void;
  onGuardar: () => void;
}

const DrawerEstadoCotizacion: React.FC<Props> = ({ 
  isOpen, onClose, cotizacion, 
  nuevoEstado, setNuevoEstado, 
  nuevoMargen, setNuevoMargen, 
  onGuardar 
}) => {
  if (!isOpen || !cotizacion) return null;

  return createPortal(
    <div className="fixed inset-0 z-50 overflow-hidden">
      <div className="absolute inset-0 bg-slate-900/40 backdrop-blur-xs transition-opacity" onClick={onClose} />
      <div className="fixed inset-y-0 right-0 max-w-sm flex pl-10">
        <div className="w-screen max-w-sm bg-white shadow-2xl flex flex-col justify-between animate-[slideInRight_200ms_ease-out]">
          
          {/* CABECERA */}
          <div className="p-6 border-b border-gray-100 flex justify-between items-center bg-gray-50/50">
            <div>
              <h3 className="text-lg font-bold text-gray-900">Editar Cotización</h3>
              <p className="text-xs text-gray-500 font-mono mt-0.5">{cotizacion.codigo_cotizacion}</p>
            </div>
            <button onClick={onClose} className="text-gray-400 hover:text-gray-600 p-2">✕</button>
          </div>

          {/* CUERPO DEL FORMULARIO */}
          <div className="p-6 flex-1 overflow-y-auto space-y-6">
            
            {/* SELECT DE ESTADO */}
            <div>
              <label className="block text-xs font-semibold text-gray-700 uppercase mb-2">Nuevo Estado</label>
              <select
                value={nuevoEstado}
                onChange={(e) => setNuevoEstado(e.target.value as TabEstado)}
                className="w-full px-3 py-2.5 text-sm border border-gray-200 rounded-lg focus:ring-2 focus:ring-blue-600"
              >
                <option value="pendiente">Pendiente</option>
                <option value="en_proceso">En Proceso (Aprobado)</option>
                <option value="rechazado">Rechazado (Baja)</option>
              </select>
            </div>

            <hr className="border-gray-100" />

            {/* SELECT DE MARGEN APLICADO */}
            <div>
              <label className="block text-xs font-semibold text-gray-700 uppercase mb-2">Margen a Aplicar (PDF)</label>
              <select
                value={nuevoMargen}
                onChange={(e) => setNuevoMargen(Number(e.target.value))}
                className="w-full px-3 py-2.5 text-sm border border-gray-200 rounded-lg focus:ring-2 focus:ring-blue-600"
              >
                <option value={1}>
                  Margen 1 ({cotizacion.porcentaje_margen_1}%) - S/. {Number(cotizacion.total_margen_1).toFixed(2)}
                </option>
                <option value={2}>
                  Margen 2 ({cotizacion.porcentaje_margen_2}%) - S/. {Number(cotizacion.total_margen_2).toFixed(2)}
                </option>
                <option value={3}>
                  Margen 3 ({cotizacion.porcentaje_margen_3}%) - S/. {Number(cotizacion.total_margen_3).toFixed(2)}
                </option>
              </select>
              <p className="text-xs text-gray-500 mt-2 leading-relaxed">
                El margen seleccionado recalculará automáticamente los precios unitarios y totales en el documento PDF para ocultar los costos base al cliente.
              </p>
            </div>

          </div>

          {/* FOOTER */}
          <div className="p-4 border-t border-gray-100 bg-gray-50 flex justify-end gap-3">
            <button onClick={onClose} className="px-4 py-2 text-sm font-semibold text-gray-600 hover:bg-gray-200 rounded-lg">Cancelar</button>
            <button onClick={onGuardar} className="btn-primary px-6 py-2 text-sm font-semibold rounded-lg shadow-sm">Guardar Cambios</button>
          </div>
        </div>
      </div>
    </div>,
    document.body
  );
};

export default DrawerEstadoCotizacion;