import React from 'react';
import { Briefcase, Calendar, Factory, ChevronRight } from 'lucide-react';

interface Props {
  grupos: any[];
  loading: boolean;
  onClickDetalles: (cotizacionId: number) => void;
}

const OrdenTrabajoTabla: React.FC<Props> = ({ grupos, loading = false,onClickDetalles }) => {
  return (
    <div className="bg-white rounded-2xl border border-gray-200 shadow-sm overflow-hidden">
      <div className="overflow-x-auto">
        <table className="w-full text-left border-collapse">
          <thead>
            <tr className="bg-gray-50/80 border-b border-gray-200 text-[11px] font-bold text-gray-500 uppercase tracking-wider">
              <th className="py-3.5 px-5">Cotización</th>
              <th className="py-3.5 px-5">Cliente</th>
              <th className="py-3.5 px-5">Proveedores</th>
              <th className="py-3.5 px-5">Progreso</th>
              <th className="py-3.5 px-5 text-right">Costo Total OTs</th>
              <th className="py-3.5 px-5">Fecha</th>
              <th className="py-3.5 px-5 text-right">Acción</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-gray-100 text-sm">
            {grupos.map((grupo) => {
              const totalOts = grupo.ordenes.length;
              const progreso =
                totalOts === 0
                  ? 0
                  : Math.round((grupo.ots_completadas / totalOts) * 100);

              return (
                <tr
                  key={grupo.cotizacion_id}
                  onClick={() => onClickDetalles(grupo.cotizacion_id)}
                  className="hover:bg-blue-50/40 transition-colors cursor-pointer group"
                >
                  {/* Código */}
                  <td className="py-3.5 px-5 whitespace-nowrap">
                    <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-md bg-blue-50 text-blue-700 text-xs font-bold uppercase tracking-wider">
                      <Briefcase size={13} />
                      {grupo.codigo_cotizacion}
                    </span>
                  </td>

                  {/* Cliente */}
                  <td className="py-3.5 px-5 font-semibold text-gray-900 max-w-xs truncate">
                    {grupo.cliente_nombre}
                  </td>

                  {/* Proveedores */}
                  <td className="py-3.5 px-5 whitespace-nowrap text-gray-600">
                    <span className="inline-flex items-center gap-1.5 text-xs font-medium bg-gray-100 text-gray-700 px-2.5 py-1 rounded-full">
                      <Factory size={13} className="text-gray-500" />
                      {totalOts} {totalOts === 1 ? 'proveedor' : 'proveedores'}
                    </span>
                  </td>

                  {/* Barra de Progreso */}
                  <td className="py-3.5 px-5 min-w-[180px]">
                    <div className="flex items-center gap-2.5">
                      <div className="flex-1 bg-gray-100 rounded-full h-2 overflow-hidden">
                        <div
                          className={`h-2 rounded-full transition-all duration-500 ${
                            progreso === 100 ? 'bg-emerald-500' : 'bg-blue-600'
                          }`}
                          style={{ width: `${progreso}%` }}
                        />
                      </div>
                      <span
                        className={`text-xs font-bold font-mono w-10 text-right ${
                          progreso === 100 ? 'text-emerald-600' : 'text-blue-600'
                        }`}
                      >
                        {progreso}%
                      </span>
                    </div>
                  </td>

                  {/* Costo Total */}
                  <td className="py-3.5 px-5 whitespace-nowrap text-right font-mono font-bold text-gray-900">
                    S/ {grupo.total_costo_ot.toFixed(2)}
                  </td>

                  {/* Fecha */}
                  <td className="py-3.5 px-5 whitespace-nowrap text-xs text-gray-500">
                    <span className="inline-flex items-center gap-1.5">
                      <Calendar size={13} className="text-gray-400" />
                      {new Date(grupo.fecha_aprobacion).toLocaleDateString('es-PE')}
                    </span>
                  </td>

                  {/* Acción */}
                  <td className="py-3.5 px-5 whitespace-nowrap text-right">
                    <button
                      type="button"
                      onClick={(e) => {
                        e.stopPropagation();
                        onClickDetalles(grupo.cotizacion_id);
                      }}
                      className="inline-flex items-center gap-1 px-3 py-1.5 rounded-lg text-xs font-bold text-gray-700 bg-gray-100 group-hover:bg-blue-600 group-hover:text-white transition-colors"
                    >
                      <span>Gestionar</span>
                      <ChevronRight size={14} />
                    </button>
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default OrdenTrabajoTabla;