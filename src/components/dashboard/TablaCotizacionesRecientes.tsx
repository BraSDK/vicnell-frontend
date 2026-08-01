import React from 'react';
import type { Cotizacion } from '../../types/cotizacion';

interface Props {
  cotizaciones: Cotizacion[];
  loading: boolean;
}

const TablaCotizacionesRecientes: React.FC<Props> = ({ cotizaciones, loading }) => {
  if (loading) {
    return <div className="p-8 text-center text-gray-400 animate-pulse text-sm">Cargando actividad comercial reciente...</div>;
  }

  if (!Array.isArray(cotizaciones) || cotizaciones.length === 0) {
    return (
      <div className="p-8 text-center text-gray-500 text-sm">
        No hay cotizaciones recientes. Genera la primera desde el módulo comercial.
      </div>
    );
  }

  return (
    <div className="overflow-x-auto">
      <table className="w-full text-left border-collapse">
        <thead>
          <tr className="bg-gray-50 border-b border-gray-200 text-xs font-semibold uppercase text-gray-500 tracking-wider">
            <th className="p-3.5">Código / Fecha</th>
            <th className="p-3.5">Cliente</th>
            <th className="p-3.5 text-center">Tiempo Entrega</th>
            <th className="p-3.5 text-right">Monto Total</th>
            <th className="p-3.5 text-center">Estado</th>
          </tr>
        </thead>
        <tbody className="text-sm divide-y divide-gray-100">
          {cotizaciones.map((cot, idx) => {
            
            // 1. Cálculo dinámico del monto según el margen activo
            const margenActivo = cot.margen_aplicado || 3;
            let montoTotal = 0;
            if (margenActivo === 1) montoTotal = cot.total_margen_1 || 0;
            else if (margenActivo === 2) montoTotal = cot.total_margen_2 || 0;
            else montoTotal = cot.total_margen_3 || 0;

            // 2. Formateo seguro de fecha
            const fechaDisplay = cot.created_at 
              ? new Date(cot.created_at).toLocaleDateString('es-PE') 
              : 'N/A';

            return (
              <tr key={cot.id ?? idx} className="hover:bg-gray-50/80 transition">
                <td className="p-3.5 font-mono text-xs text-gray-500">
                  <span className="font-bold text-gray-800">
                    {cot.codigo_cotizacion || (cot.id ? `#${cot.id}` : 'N/A')}
                  </span>
                  <span className="block text-[11px] text-gray-400">{fechaDisplay}</span>
                </td>
                <td className="p-3.5 font-semibold text-gray-900">
                  {cot.cliente?.razon_social || `Cliente ID: ${cot.cliente_id}`}
                </td>
                <td className="p-3.5 text-center font-mono text-xs text-gray-600">
                  {cot.tiempo_entrega_dias} días
                </td>
                <td className="p-3.5 text-right font-mono font-bold text-gray-900">
                  S/. {Number(montoTotal).toFixed(2)}
                </td>
                <td className="p-3.5 text-center">
                  {/* 3. Validación estricta usando los estados de la interfaz actual */}
                  <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-semibold uppercase tracking-wider ${
                    cot.estado === 'en_proceso' ? 'bg-emerald-50 text-emerald-700 border border-emerald-200' :
                    cot.estado === 'rechazado' ? 'bg-red-50 text-red-700 border border-red-200' :
                    'bg-amber-50 text-amber-700 border border-amber-200'
                  }`}>
                    {cot.estado === 'en_proceso' ? 'En Proceso' : cot.estado || 'Pendiente'}
                  </span>
                </td>
              </tr>
            );
          })}
        </tbody>
      </table>
    </div>
  );
};

export default TablaCotizacionesRecientes;