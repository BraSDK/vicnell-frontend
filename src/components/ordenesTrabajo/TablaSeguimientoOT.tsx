import React from 'react';
import { CheckCircle, Clock, AlertTriangle, ChevronRight } from 'lucide-react';

interface Props {
  ordenes: any[];
  onVerDetalles: (ot: any) => void;
}

const TablaSeguimientoOT: React.FC<Props> = ({ ordenes, onVerDetalles }) => {
  
  // Función para calcular el progreso de la entrega
  const calcularProgreso = (fechaCreacion: string, diasPromedio: number = 1) => {
    const inicio = new Date(fechaCreacion).getTime();
    const hoy = new Date().getTime();
    const diasTranscurridos = Math.floor((hoy - inicio) / (1000 * 3600 * 24));
    
    // Evitamos división por cero si el proveedor no tiene días configurados
    const diasMeta = diasPromedio > 0 ? diasPromedio : 1; 
    let porcentaje = (diasTranscurridos / diasMeta) * 100;
    
    const estaAtrasado = diasTranscurridos > diasMeta;
    if (porcentaje > 100) porcentaje = 100; // Tope visual

    return { diasTranscurridos, porcentaje, estaAtrasado, diasMeta };
  };

  return (
    <div className="overflow-x-auto">
      <table className="w-full text-left border-collapse">
        <thead>
          <tr className="bg-gray-50/50 border-b border-gray-100 text-xs font-bold uppercase text-gray-500 tracking-wider">
            <th className="p-4">Código OT</th>
            <th className="p-4">Proveedor</th>
            <th className="p-4 w-1/3">Progreso de Entrega</th>
            <th className="p-4 text-center">Estado</th>
            <th className="p-4 text-right">Costo</th>
            <th className="p-4 text-right">Acciones</th>
          </tr>
        </thead>
        <tbody className="text-sm divide-y divide-gray-50">
          {ordenes.map((ot) => {
            // Asume que tu campo en BD se llama "dias_entrega"
            const diasPromedio = ot.proveedor?.dias_entrega || 5; 
            const progreso = calcularProgreso(ot.created_at, diasPromedio);

            // Colores dinámicos para la barra
            let colorBarra = "bg-blue-500";
            if (progreso.estaAtrasado) colorBarra = "bg-red-500";
            else if (progreso.porcentaje > 75) colorBarra = "bg-amber-500";

            return (
              <tr key={ot.id} className="hover:bg-gray-50/50 transition-colors">
                <td className="p-4 font-mono font-bold text-gray-900">{ot.codigo_ot}</td>
                <td className="p-4 font-medium text-gray-800">
                  {ot.proveedor?.razon_social || 'Desconocido'}
                  <div className="text-xs text-gray-500 font-normal mt-0.5">{ot.detalles?.length || 0} ítems solicitados</div>
                </td>
                
                {/* COLUMNA DE BARRA DE SEGUIMIENTO */}
                <td className="p-4">
                  <div className="flex justify-between text-xs mb-1.5 font-medium">
                    <span className={progreso.estaAtrasado ? 'text-red-600 font-bold' : 'text-gray-600'}>
                      {progreso.diasTranscurridos} días transcurridos
                    </span>
                    <span className="text-gray-500">Meta: {progreso.diasMeta} días</span>
                  </div>
                  <div className="w-full bg-gray-100 rounded-full h-2 overflow-hidden">
                    <div 
                      className={`${colorBarra} h-2 rounded-full transition-all duration-700`}
                      style={{ width: `${progreso.porcentaje}%` }}
                    />
                  </div>
                  {progreso.estaAtrasado && (
                    <div className="flex items-center gap-1 text-[10px] text-red-500 mt-1.5 font-bold uppercase">
                      <AlertTriangle size={10} /> Retraso Detectado
                    </div>
                  )}
                </td>

                <td className="p-4 text-center">
                  <span className={`inline-flex items-center gap-1 px-2.5 py-1 rounded-md text-xs font-bold uppercase tracking-wider ${
                    ot.estado_compra === 'pendiente' ? 'bg-amber-50 text-amber-700' : 'bg-emerald-50 text-emerald-700'
                  }`}>
                    {ot.estado_compra === 'pendiente' ? <Clock size={12} /> : <CheckCircle size={12} />}
                    {ot.estado_compra}
                  </span>
                </td>
                
                <td className="p-4 text-right font-mono font-bold text-gray-900">
                  S/ {Number(ot.total_costo_ot).toFixed(2)}
                </td>
                
                <td className="p-4 text-right">
                    <button 
                        onClick={() => onVerDetalles(ot)} 
                        className="p-2 text-gray-400 hover:text-blue-600 hover:bg-blue-50 rounded-lg transition-colors"
                    >
                        <ChevronRight size={18} />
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