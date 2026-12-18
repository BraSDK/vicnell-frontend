import React from 'react';
import { X, FileText, User, Calendar, Building, Clock, Package, Wrench, Cpu } from 'lucide-react';
import { createPortal } from 'react-dom';

interface DrawerDetalleCotizacionProps {
  isOpen: boolean;
  onClose: () => void;
  cotizacion: any;
  onManejarPdf: (cotizacion: any, accion: 'ver' | 'descargar') => Promise<string | void>;
}

const DrawerDetalleCotizacion: React.FC<DrawerDetalleCotizacionProps> = ({
  isOpen,
  onClose,
  cotizacion,
  onManejarPdf,
}) => {
  if (!isOpen || !cotizacion) return null;

  const badgeEstado: Record<string, string> = {
    pendiente: 'bg-amber-50 text-amber-700 border-amber-200',
    aprobada: 'bg-emerald-50 text-emerald-700 border-emerald-200',
    rechazada: 'bg-red-50 text-red-700 border-red-200',
  };

  const renderTipoIcono = (tipo: string) => {
    switch (tipo) {
      case 'maquina':
        return { label: 'Máquina / Impresión', icon: <Cpu size={13} className="text-purple-600" />, style: 'bg-purple-50 text-purple-700' };
      case 'servicio':
        return { label: 'Servicio', icon: <Wrench size={13} className="text-emerald-600" />, style: 'bg-emerald-50 text-emerald-700' };
      default:
        return { label: 'Material', icon: <Package size={13} className="text-blue-600" />, style: 'bg-blue-50 text-blue-700' };
    }
  };

  const escalas = [
    {
      nivel: 1,
      nombre: 'Escala Corporativa',
      porcentaje: Number(cotizacion.porcentaje_margen_1 ?? 33),
      total: Number(cotizacion.total_margen_1 ?? 0),
    },
    {
      nivel: 2,
      nombre: 'Escala Estándar',
      porcentaje: Number(cotizacion.porcentaje_margen_2 ?? 38),
      total: Number(cotizacion.total_margen_2 ?? 0),
    },
    {
      nivel: 3,
      nombre: 'Escala Premium',
      porcentaje: Number(cotizacion.porcentaje_margen_3 ?? 43),
      total: Number(cotizacion.total_margen_3 ?? 0),
    },
  ];

  return createPortal(
    <>
      {/* OVERLAY DEL DRAWER */}
      <div
        className="fixed inset-0 bg-gray-900/40 backdrop-blur-sm z-40 transition-opacity"
        onClick={onClose}
      />

      {/* DRAWER PANEL */}
      <div className="fixed inset-y-0 right-0 w-full max-w-lg bg-white shadow-2xl z-50 transform transition-transform duration-300 flex flex-col">
        
        {/* HEADER */}
        <div className="px-6 py-5 border-b border-gray-100 flex justify-between items-center bg-gray-50/50">
          <div>
            <div className="flex items-center gap-2.5">
              <h2 className="text-lg font-bold text-gray-900 flex items-center gap-2">
                <FileText size={20} className="text-blue-600" />
                {cotizacion.codigo_cotizacion}
              </h2>
              <span className={`text-[11px] font-semibold uppercase px-2.5 py-0.5 rounded-full border ${badgeEstado[cotizacion.estado] || 'bg-gray-100 text-gray-700 border-gray-200'}`}>
                {cotizacion.estado}
              </span>
            </div>
            <p className="text-xs text-gray-500 mt-1">Detalle completo de insumos, servicios y escalas</p>
          </div>
          <button
            onClick={onClose}
            className="p-2 text-gray-400 hover:bg-gray-100 hover:text-gray-700 rounded-xl transition"
          >
            <X size={20} />
          </button>
        </div>

        {/* BODY */}
        <div className="flex-1 overflow-y-auto p-6 space-y-5">
          
          {/* 1. Información General */}
          <div className="bg-white border border-gray-100 rounded-2xl p-5 shadow-sm">
            <h3 className="text-xs font-bold text-gray-400 uppercase tracking-wider mb-4">Información General</h3>
            <div className="grid grid-cols-2 gap-4">
              <div className="col-span-2 flex items-start gap-3">
                <Building size={16} className="text-gray-400 mt-0.5 shrink-0" />
                <div>
                  <p className="text-sm font-semibold text-gray-900">{cotizacion.cliente?.razon_social}</p>
                  <p className="text-xs text-gray-500">RUC: {cotizacion.cliente?.ruc || 'N/A'}</p>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <User size={16} className="text-gray-400 mt-0.5 shrink-0" />
                <div>
                  <p className="text-xs text-gray-400">Generado por</p>
                  <p className="text-sm font-medium text-gray-800">{cotizacion.usuario?.name || 'Sistema'}</p>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <Calendar size={16} className="text-gray-400 mt-0.5 shrink-0" />
                <div>
                  <p className="text-xs text-gray-400">Fecha Emisión</p>
                  <p className="text-sm font-medium text-gray-800">
                    {new Date(cotizacion.created_at).toLocaleDateString('es-PE')}
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <Clock size={16} className="text-gray-400 mt-0.5 shrink-0" />
                <div>
                  <p className="text-xs text-gray-400">Tiempo Entrega</p>
                  <p className="text-sm font-medium text-gray-800">
                    {cotizacion.tiempo_entrega_dias} {cotizacion.tiempo_entrega_dias === 1 ? 'día' : 'días'}
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* 2. Desglose de Ítems Cotizados */}
          <div className="bg-white border border-gray-100 rounded-2xl p-5 shadow-sm">
            <div className="flex items-center justify-between mb-3">
              <h3 className="text-xs font-bold text-gray-400 uppercase tracking-wider">
                Ítems Cotizados ({cotizacion.detalles?.length || 0})
              </h3>
            </div>

            {cotizacion.detalles && cotizacion.detalles.length > 0 ? (
              <div className="divide-y divide-gray-100">
                {cotizacion.detalles.map((item: any) => {
                  const meta = renderTipoIcono(item.tipo_item);
                  return (
                    <div key={item.id} className="py-3 first:pt-0 last:pb-0 flex items-start justify-between gap-3">
                      <div className="space-y-1">
                        <span className={`inline-flex items-center gap-1 text-[10px] font-semibold px-2 py-0.5 rounded-md ${meta.style}`}>
                          {meta.icon}
                          {meta.label}
                        </span>
                        <p className="text-sm font-medium text-gray-900 leading-snug">
                          {item.descripcion_elemento}
                        </p>
                        <p className="text-xs text-gray-500 font-mono">
                          Cant: {Number(item.cantidad)} × S/. {Number(item.costo_unitario_proveedor).toFixed(2)}
                        </p>
                      </div>
                      <span className="text-sm font-mono font-semibold text-gray-800 shrink-0">
                        S/. {Number(item.subtotal_proveedor).toFixed(2)}
                      </span>
                    </div>
                  );
                })}
              </div>
            ) : (
              <p className="text-xs text-gray-400 italic">No hay detalles registrados en esta cotización.</p>
            )}
          </div>

          {/* 3. Resumen Financiero y Escalas Dinámicas */}
          <div className="bg-slate-900 text-white rounded-2xl p-5 shadow-sm space-y-4">
            <div className="flex items-center justify-between border-b border-slate-800 pb-3">
              <span className="text-xs font-semibold text-slate-400 uppercase tracking-wider">
                Costo Base Proveedores
              </span>
              <span className="text-xl font-mono font-extrabold text-white">
                S/. {Number(cotizacion.total_costo_base).toFixed(2)}
              </span>
            </div>

            <div className="space-y-2">
              <span className="block text-[11px] font-semibold text-slate-400 uppercase tracking-wider">
                Precios de Venta por Escala
              </span>
              {escalas.map((escala) => {
                const esAprobada = Number(cotizacion.margen_aplicado) === escala.porcentaje;
                return (
                  <div
                    key={escala.nivel}
                    className={`flex items-center justify-between px-3.5 py-2.5 rounded-xl border ${
                      esAprobada
                        ? 'bg-emerald-500/15 border-emerald-500/40'
                        : 'bg-slate-800/70 border-slate-800'
                    }`}
                  >
                    <div>
                      <div className="flex items-center gap-2">
                        <span className="text-xs text-slate-300 font-medium">
                          {escala.nombre} ({escala.porcentaje}%)
                        </span>
                        {esAprobada && (
                          <span className="text-[10px] font-bold uppercase px-1.5 py-0.5 rounded bg-emerald-500 text-slate-950">
                            Aplicado
                          </span>
                        )}
                      </div>
                    </div>
                    <span className="text-sm font-mono font-bold text-white">
                      S/. {escala.total.toFixed(2)}
                    </span>
                  </div>
                );
              })}
            </div>
          </div>
        </div>

        {/* FOOTER & ACCIONES (Delega al ModalVistaPreviaPdf global) */}
        <div className="p-5 border-t border-gray-100 bg-gray-50 flex gap-3">
          <button
            type="button"
            onClick={() => onManejarPdf(cotizacion, 'ver')}
            className="flex-1 py-3 bg-gray-900 hover:bg-gray-800 text-white rounded-xl font-medium text-sm transition flex items-center justify-center gap-2 shadow-sm"
          >
            <FileText size={17} />
            Vista Previa PDF
          </button>
          <button
            type="button"
            onClick={() => onManejarPdf(cotizacion, 'descargar')}
            className="px-4 py-3 bg-white hover:bg-gray-100 text-gray-700 border border-gray-200 rounded-xl font-medium text-sm transition"
          >
            Descargar
          </button>
        </div>
      </div>
    </>,
    document.body
  );
};

export default DrawerDetalleCotizacion;