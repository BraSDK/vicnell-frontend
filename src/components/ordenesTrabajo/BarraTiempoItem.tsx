import React from 'react';
import { AlertTriangle } from 'lucide-react';

interface Props {
  fechaCreacion: string;
  fechaEntrega?: string | null;
  diasMeta: number;
  entregado: boolean;
}

const BarraTiempoItem: React.FC<Props> = ({
  fechaCreacion,
  fechaEntrega,
  diasMeta,
  entregado,
}) => {
  const inicio = new Date(fechaCreacion).getTime();
  const fin =
    entregado && fechaEntrega
      ? new Date(fechaEntrega).getTime()
      : new Date().getTime();

  const diasTranscurridos = Math.max(
    0,
    Math.floor((fin - inicio) / (1000 * 3600 * 24))
  );
  const metaSegura = diasMeta > 0 ? diasMeta : 1;
  const estaAtrasado = diasTranscurridos > metaSegura;

  let porcentaje = (diasTranscurridos / metaSegura) * 100;
  if (entregado || porcentaje > 100) porcentaje = 100;

  let colorBarra = 'bg-blue-500';
  if (entregado) {
    colorBarra = estaAtrasado ? 'bg-amber-500' : 'bg-emerald-500';
  } else if (estaAtrasado) {
    colorBarra = 'bg-red-500';
  } else if (porcentaje > 75) {
    colorBarra = 'bg-amber-500';
  }

  return (
    <div>
      <div className="flex justify-between text-[11px] mb-1 font-medium">
        <span
          className={
            !entregado && estaAtrasado
              ? 'text-red-600 font-bold'
              : entregado
              ? 'text-emerald-700 font-semibold'
              : 'text-gray-600'
          }
        >
          {entregado
            ? `En ${diasTranscurridos}d`
            : `${diasTranscurridos}d transcurridos`}
        </span>
        <span className="text-gray-400">Meta: {metaSegura}d</span>
      </div>

      <div className="w-full bg-gray-100 rounded-full h-1.5 overflow-hidden">
        <div
          className={`${colorBarra} h-1.5 rounded-full transition-all duration-500`}
          style={{ width: `${porcentaje}%` }}
        />
      </div>

      {!entregado && estaAtrasado && (
        <div className="flex items-center gap-1 text-[10px] text-red-500 mt-1 font-bold uppercase">
          <AlertTriangle size={10} /> Retraso
        </div>
      )}
      {entregado && estaAtrasado && (
        <div className="text-[10px] text-amber-600 mt-1 font-semibold">
          Recibido fuera de plazo
        </div>
      )}
    </div>
  );
};

export default BarraTiempoItem;