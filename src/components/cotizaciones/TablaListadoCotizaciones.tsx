import React from 'react';
import { Eye, Download, Edit2 } from 'lucide-react';

interface Props {
  cotizaciones: any[];
  loading: boolean;
  onEditarEstado: (cotizacion: any) => void;
  onManejarPdf: (cotizacion: any, accion: 'ver' | 'descargar') => void;
  onVerDetalles: (cotizacion: any) => void; 
}

const TablaListadoCotizaciones: React.FC<Props> = ({ cotizaciones, loading, onEditarEstado, onManejarPdf, onVerDetalles }) => {
  if (loading) {
    return (
      <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-12 text-center text-gray-500 animate-pulse">
        Cargando historial de cotizaciones...
      </div>
    );
  }

  return (
    <div className="bg-white rounded-xl shadow-sm border border-gray-200 overflow-hidden">
      <div className="overflow-x-auto">
        <table className="w-full text-left border-collapse">
          <thead>
            <tr className="bg-gray-50 border-b border-gray-100 text-xs font-bold uppercase text-gray-500 tracking-wider">
              <th className="p-4">Código</th>
              <th className="p-4">Fecha Emisión</th>
              <th className="p-4">Cliente</th>
              <th className="p-4">Usuario</th>
              <th className="p-4 text-right">Costo Base Aprox.</th>
              {/* CAMBIO: Renombramos a 'Acciones' y lo alineamos a la derecha para un acabado más profesional */}
              <th className="p-4 text-right">Acciones</th>
            </tr>
          </thead>
          <tbody className="text-sm divide-y divide-gray-50">
            {cotizaciones.length === 0 ? (
              <tr>
                {/* CAMBIO: Subimos a colSpan={5} a colSpan={6} para que cubra la nueva columna */}
                <td colSpan={6} className="p-8 text-center text-gray-500">
                  No se encontraron cotizaciones en esta bandeja.
                </td>
              </tr>
            ) : (
              cotizaciones.map((cotizacion) => (
                <tr key={cotizacion.id} className="hover:bg-gray-50/50 transition-colors group">
                  <td className="p-4 font-mono font-bold text-gray-900">{cotizacion.codigo_cotizacion}</td>
                  <td className="p-4 text-gray-600">
                    {new Date(cotizacion.created_at).toLocaleDateString('es-PE')}
                  </td>
                  <td className="p-4 font-medium text-gray-800">
                    {cotizacion.cliente?.razon_social || 'Desconocido'}
                  </td>
                  <td className="p-4 text-gray-600">
                    {cotizacion.usuario?.name || 'Sistema'}
                  </td>
                  <td className="p-4 text-right font-mono font-bold text-gray-900">
                    S/. {Number(cotizacion.total_costo_base).toFixed(2)}
                  </td>
                  <td className="p-4">
                    {/* CAMBIO: flex justify-end alinea los botones limpiamente con la cabecera */}
                    <div className="flex justify-end gap-2">
                      <button 
                        onClick={() => onEditarEstado(cotizacion)}
                        className="flex items-center gap-1.5 px-3 py-1.5 bg-amber-50 text-amber-700 hover:bg-amber-100 rounded-lg text-xs font-bold transition"
                        title="Cambiar Estado de Cotización"
                      >
                        <Edit2 size={14} /> Estado
                      </button>

                      {/* --- BOTÓN VER PDF (ABRE EN NUEVA PESTAÑA) --- */}
                      <button 
                        onClick={() => onVerDetalles(cotizacion)}
                        className="flex items-center gap-1.5 px-3 py-1.5 bg-blue-50 text-blue-700 hover:bg-blue-100 rounded-lg text-xs font-bold transition"
                        title="Ver detalles de la cotización"
                      >
                        <Eye size={14} /> Detalle
                      </button>
                      
                      <button 
                        onClick={() => onManejarPdf(cotizacion, 'descargar')}
                        className="flex items-center gap-1.5 px-3 py-1.5 bg-gray-50 text-gray-700 hover:bg-gray-200 rounded-lg text-xs font-bold transition"
                        title="Descargar archivo"
                      >
                        <Download size={14} />
                      </button>
                    </div>
                  </td>
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default TablaListadoCotizaciones;