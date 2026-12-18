import React, { useState } from 'react';
import { createPortal } from 'react-dom';
import { CheckCircle2, Clock, Package, Check } from 'lucide-react';

interface Props {
  isOpen: boolean;
  onClose: () => void;
  otSeleccionada: any;
  onActualizarEstado: (id: number, nuevoEstado: string) => void;
  onActualizarEntregaDetalle: (
    detalleId: number,
    nuevoEstado: 'pendiente' | 'entregado'
  ) => Promise<void>;
}

const DrawerGestionOT: React.FC<Props> = ({
  isOpen,
  onClose,
  otSeleccionada,
  onActualizarEstado,
  onActualizarEntregaDetalle,
}) => {
  const [cargandoId, setCargandoId] = useState<number | null>(null);

  if (!isOpen || !otSeleccionada) return null;

  const detalles = otSeleccionada.detalles || [];
  const entregados = detalles.filter((d: any) => d.estado_entrega === 'entregado').length;

  const toggleItem = async (detalle: any) => {
    const siguiente = detalle.estado_entrega === 'entregado' ? 'pendiente' : 'entregado';
    try {
      setCargandoId(detalle.id);
      await onActualizarEntregaDetalle(detalle.id, siguiente);
    } finally {
      setCargandoId(null);
    }
  };

  return createPortal(
    <div className="fixed inset-0 z-50 overflow-hidden">
      <div className="absolute inset-0 bg-slate-900/40 backdrop-blur-xs transition-opacity" onClick={onClose} />
      <div className="fixed inset-y-0 right-0 max-w-md flex pl-10">
        <div className="w-screen max-w-md bg-white shadow-2xl flex flex-col justify-between animate-[slideInRight_200ms_ease-out]">
          
          {/* Cabecera */}
          <div className="p-6 border-b border-gray-100 flex justify-between items-center bg-gray-50/50">
            <div>
              <h3 className="text-lg font-bold text-gray-900">Gestión de Orden</h3>
              <p className="text-xs text-gray-500 font-mono mt-0.5">{otSeleccionada.codigo_ot}</p>
            </div>
            <button onClick={onClose} className="text-gray-400 hover:text-gray-600 p-2">✕</button>
          </div>

          {/* Contenido */}
          <div className="p-6 flex-1 overflow-y-auto space-y-6">
            
            {/* Info del Proveedor */}
            <div className="bg-blue-50/50 p-4 rounded-xl border border-blue-100">
              <p className="text-xs font-bold text-blue-600 uppercase mb-1">Proveedor Asignado</p>
              <p className="font-bold text-gray-900">{otSeleccionada.proveedor?.razon_social}</p>
              <p className="text-sm text-gray-600">{otSeleccionada.proveedor?.contacto || 'Sin contacto registrado'}</p>
            </div>

            {/* Lista de Detalles */}
            <div>
              <div className="flex items-center justify-between mb-3">
                <h4 className="text-sm font-bold text-gray-800 flex items-center gap-2">
                  <Package size={16} /> Ítems Solicitados
                </h4>
                <span className="text-xs font-semibold text-gray-500">
                  {entregados}/{detalles.length} entregados
                </span>
              </div>

              <div className="space-y-2.5">
                {detalles.map((detalle: any) => {
                  const entregado = detalle.estado_entrega === 'entregado';

                  return (
                    <div
                      key={detalle.id}
                      className={`p-3 border rounded-lg transition-colors ${
                        entregado ? 'bg-emerald-50/40 border-emerald-200' : 'border-gray-100 shadow-sm'
                      }`}
                    >
                      <div className="flex items-start justify-between gap-2">
                        <p className="text-sm font-bold text-gray-800 leading-tight">
                          {detalle.descripcion_item}
                        </p>

                        {otSeleccionada.estado_compra === 'pendiente' ? (
                          <button
                            type="button"
                            disabled={cargandoId === detalle.id}
                            onClick={() => toggleItem(detalle)}
                            title={entregado ? 'Marcar como pendiente' : 'Confirmar entrega'}
                            className={`shrink-0 inline-flex items-center gap-1 px-2 py-0.5 rounded text-[11px] font-bold transition-colors ${
                              entregado
                                ? 'bg-emerald-100 text-emerald-700 hover:bg-emerald-200'
                                : 'bg-gray-100 text-gray-600 hover:bg-blue-50 hover:text-blue-600'
                            }`}
                          >
                            {entregado ? <Check size={12} /> : <Clock size={12} />}
                            {entregado ? 'Entregado' : 'Pendiente'}
                          </button>
                        ) : (
                          <span className="text-[11px] font-bold text-emerald-700">Entregado</span>
                        )}
                      </div>

                      <div className="flex justify-between items-end mt-2">
                        <p className="text-xs text-gray-500">
                          Cant: <span className="font-bold text-gray-900">{detalle.cantidad_pedida}</span>
                        </p>
                        <p className="text-xs font-mono font-bold text-gray-900">
                          S/ {Number(detalle.subtotal).toFixed(2)}
                        </p>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          </div>

          {/* Footer con Acciones Generales */}
          <div className="p-4 border-t border-gray-100 bg-gray-50 flex flex-col gap-3">
            <div className="flex justify-between items-center px-2 mb-2">
              <span className="text-sm font-bold text-gray-600">Total a Pagar:</span>
              <span className="text-lg font-mono font-bold text-blue-700">
                S/ {Number(otSeleccionada.total_costo_ot).toFixed(2)}
              </span>
            </div>
            
            {otSeleccionada.estado_compra === 'pendiente' ? (
              <button 
                onClick={() => onActualizarEstado(otSeleccionada.id, 'pagado')}
                className="w-full flex justify-center items-center gap-2 px-6 py-3 bg-emerald-600 hover:bg-emerald-700 text-white text-sm font-bold rounded-xl shadow-sm transition-colors"
              >
                <CheckCircle2 size={18} /> Marcar como Entregado / Pagado
              </button>
            ) : (
              <div className="w-full text-center px-6 py-3 bg-gray-200 text-gray-600 text-sm font-bold rounded-xl flex justify-center items-center gap-2">
                <CheckCircle2 size={18} /> Orden Completada
              </div>
            )}
          </div>

        </div>
      </div>
    </div>,
    document.body
  );
};

export default DrawerGestionOT;