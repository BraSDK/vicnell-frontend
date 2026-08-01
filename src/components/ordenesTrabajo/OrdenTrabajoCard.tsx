import React from 'react';
import { Briefcase, Calendar, CheckCircle2, Factory, ChevronRight } from 'lucide-react';

interface Props {
  grupo: any;
  onClickDetalles: (cotizacionId: number) => void;
}

const OrdenTrabajoCard: React.FC<Props> = ({ grupo, onClickDetalles }) => {
  const totalOts = grupo.ordenes.length;
  const progresoPorcentaje = totalOts === 0 ? 0 : Math.round((grupo.ots_completadas / totalOts) * 100);

  return (
    <div className="bg-white rounded-2xl p-6 shadow-sm border border-gray-200 hover:shadow-md hover:border-blue-200 transition-all duration-300 group flex flex-col justify-between">
      
      {/* Cabecera de la Tarjeta */}
      <div>
        <div className="flex justify-between items-start mb-4">
          <div className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-md bg-blue-50 text-blue-700 text-xs font-bold uppercase tracking-wider">
            <Briefcase size={14} />
            {grupo.codigo_cotizacion}
          </div>
          <div className="flex items-center gap-1 text-xs text-gray-400 font-medium">
            <Calendar size={14} />
            {new Date(grupo.fecha_aprobacion).toLocaleDateString('es-PE')}
          </div>
        </div>

        <h3 className="text-lg font-bold text-gray-900 leading-tight mb-1 line-clamp-2">
          {grupo.cliente_nombre}
        </h3>
        <p className="text-sm text-gray-500 flex items-center gap-1.5 mb-6">
          <Factory size={16} /> {totalOts} {totalOts === 1 ? 'Proveedor asignado' : 'Proveedores asignados'}
        </p>
      </div>

      {/* Barra de Progreso y Costos */}
      <div>
        <div className="flex justify-between items-end mb-2">
          <div>
            <p className="text-xs text-gray-500 font-semibold mb-0.5">Costo Total OTs</p>
            <p className="text-sm font-mono font-bold text-gray-900">S/ {grupo.total_costo_ot.toFixed(2)}</p>
          </div>
          <div className="text-right">
            <p className="text-xs font-bold text-blue-600">{progresoPorcentaje}% Completado</p>
          </div>
        </div>

        {/* Diseño de Barra de Progreso */}
        <div className="w-full bg-gray-100 rounded-full h-2.5 mb-5 overflow-hidden">
          <div 
            className="bg-blue-600 h-2.5 rounded-full transition-all duration-700 ease-in-out" 
            style={{ width: `${progresoPorcentaje}%` }}
          />
        </div>

        <button 
          onClick={() => onClickDetalles(grupo.cotizacion_id)}
          className="w-full flex justify-between items-center px-4 py-2.5 bg-gray-50 hover:bg-blue-600 text-gray-700 hover:text-white rounded-xl text-sm font-bold transition-colors"
        >
          <span>Gestionar Entregas</span>
          <ChevronRight size={16} className="text-gray-400 group-hover:text-white transition-colors" />
        </button>
      </div>

    </div>
  );
};

export default OrdenTrabajoCard;