import React from 'react';
import { CheckCircle, Clock, AlertTriangle, PackageCheck, SlidersHorizontal } from 'lucide-react';

interface Props {
  ordenes: any[];
  onVerDetalles: (ot: any) => void;
}

const TablaSeguimientoOT: React.FC<Props> = ({ ordenes, onVerDetalles }) => {
  const calcularProgreso = (fechaCreacion: string, diasPromedio: number = 1) => {
    const inicio = new Date(fechaCreacion).getTime();
    const hoy = new Date().getTime();
    const diasTranscurridos = Math.max(0, Math.floor((hoy - inicio) / (1000 * 3600 * 24)));

    const diasMeta = diasPromedio > 0 ? diasPromedio : 1;
    let porcentaje = (diasTranscurridos / diasMeta) * 100;

    const estaAtrasado = diasTranscurridos > diasMeta;
    if (porcentaje > 100) porcentaje = 100;

    return { diasTranscurridos, porcentaje, estaAtrasado, diasMeta };
  };

  return (
    <div className="overflow-x-auto">
      <table className="w-full text-left border-collapse">
        <thead>
          <tr className="bg-gray-50/50 border-b border-gray-100 text-xs font-bold uppercase text-gray-500 tracking-wider">
            <th className="p-4">Código OT</th>
            <th className="p-4">Proveedor / Recepción</th>
            <th className="p-4 w-1/3">Tiempo de Entrega (SLA)</th>
            <th className="p-4 text-center">Estado Orden</th>
            <th className="p-4 text-right">Costo</th>
            <th className="p-4 text-right">Acciones</th>
          </tr>
        </thead>
        <tbody className="text-sm divide-y divide-gray-50">
          {ordenes.map((ot) => {
            const diasPromedio = Number(ot.proveedor?.dias_promedio_entrega) || 5;
            const progreso = calcularProgreso(ot.created_at, diasPromedio);

            const detalles = ot.detalles || [];
            const totalItems = detalles.length;
            const entregadosCount = detalles.filter(
              (d: any) => d.estado_entrega === 'entregado'
            ).length;
            const todosEntregados = totalItems > 0 && entregadosCount === totalItems;
            const ordenCerrada = ot.estado_compra === 'pagado' || todosEntregados;

            let colorBarra = 'bg-blue-500';
            if (ordenCerrada) colorBarra = 'bg-emerald-500';
            else if (progreso.estaAtrasado) colorBarra = 'bg-red-500';
            else if (progreso.porcentaje > 75) colorBarra = 'bg-amber-500';

            return (
              <tr key={ot.id} className="hover:bg-gray-50/50 transition-colors">
                <td className="p-4 font-mono font-bold text-gray-900">{ot.codigo_ot}</td>

                <td className="p-4">
                  <div className="font-bold text-gray-800">
                    {ot.proveedor?.razon_social || 'Desconocido'}
                  </div>
                  <div className="mt-1 inline-flex items-center gap-1.5 text-xs">
                    <span
                      className={`inline-flex items-center gap-1 px-2 py-0.5 rounded-full font-semibold ${
                        todosEntregados
                          ? 'bg-emerald-50 text-emerald-700 border border-emerald-200'
                          : 'bg-gray-100 text-gray-600'
                      }`}
                    >
                      <PackageCheck size={12} />
                      {entregadosCount}/{totalItems} ítems entregados
                    </span>
                  </div>
                </td>

                {/* COLUMNA DE BARRA DE TIEMPO */}
                <td className="p-4">
                  <div className="flex justify-between text-xs mb-1.5 font-medium">
                    <span
                      className={
                        !ordenCerrada && progreso.estaAtrasado
                          ? 'text-red-600 font-bold'
                          : 'text-gray-600'
                      }
                    >
                      {progreso.diasTranscurridos} días transcurridos
                    </span>
                    <span className="text-gray-500">Meta: {progreso.diasMeta} días</span>
                  </div>
                  <div className="w-full bg-gray-100 rounded-full h-2 overflow-hidden">
                    <div
                      className={`${colorBarra} h-2 rounded-full transition-all duration-700`}
                      style={{ width: `${ordenCerrada ? 100 : progreso.porcentaje}%` }}
                    />
                  </div>
                  {!ordenCerrada && progreso.estaAtrasado && (
                    <div className="flex items-center gap-1 text-[10px] text-red-500 mt-1.5 font-bold uppercase">
                      <AlertTriangle size={10} /> Retraso Detectado
                    </div>
                  )}
                  {todosEntregados && ot.estado_compra === 'pendiente' && (
                    <div className="text-[10px] text-emerald-600 mt-1.5 font-bold uppercase">
                      Materiales recibidos — Listo para liquidar pago
                    </div>
                  )}
                </td>

                <td className="p-4 text-center">
                  <span
                    className={`inline-flex items-center gap-1 px-2.5 py-1 rounded-md text-xs font-bold uppercase tracking-wider ${
                      ot.estado_compra === 'pendiente'
                        ? 'bg-amber-50 text-amber-700'
                        : 'bg-emerald-50 text-emerald-700'
                    }`}
                  >
                    {ot.estado_compra === 'pendiente' ? (
                      <Clock size={12} />
                    ) : (
                      <CheckCircle size={12} />
                    )}
                    {ot.estado_compra}
                  </span>
                </td>

                <td className="p-4 text-right font-mono font-bold text-gray-900">
                  S/ {Number(ot.total_costo_ot).toFixed(2)}
                </td>

                <td className="p-4 text-right">
                  <button
                    onClick={() => onVerDetalles(ot)}
                    className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-bold text-blue-700 bg-blue-50 hover:bg-blue-100 rounded-lg transition-colors"
                  >
                    <SlidersHorizontal size={14} />
                    Gestionar
                  </button>
                </td>
              </tr>
            );
          })}
        </tbody>
      </table>
    </div>
  );
};

export default TablaSeguimientoOT;