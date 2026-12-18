import React, { useState } from 'react';
import { CheckCircle2, Clock, Truck, RotateCcw } from 'lucide-react';
import BadgeTipoItem from './BadgeTipoItem';
import BarraTiempoItem from './BarraTiempoItem';

interface Props {
  item: any;
  onActualizarEntregaDetalle: (
    detalleId: number,
    nuevoEstado: 'pendiente' | 'entregado'
  ) => Promise<void>;
}

const FilaEntregaItem: React.FC<Props> = ({
  item,
  onActualizarEntregaDetalle,
}) => {
  const [cargando, setCargando] = useState(false);
  const entregado = item.estado_entrega === 'entregado';

  const handleToggle = async () => {
    const siguiente = entregado ? 'pendiente' : 'entregado';
    try {
      setCargando(true);
      await onActualizarEntregaDetalle(item.id, siguiente);
    } finally {
      setCargando(false);
    }
  };

  return (
    <tr className={entregado ? 'bg-emerald-50/20' : 'hover:bg-gray-50/50'}>
      <td className="p-4">
        <BadgeTipoItem tipo={item.tipo_item} />
      </td>

      <td className="p-4 font-medium text-gray-800">{item.descripcion_item}</td>

      <td className="p-4">
        <div className="font-semibold text-gray-800">{item.proveedor_nombre}</div>
        <div className="text-xs font-mono text-gray-400">{item.codigo_ot}</div>
      </td>

      <td className="p-4 text-center font-mono font-bold text-gray-700">
        {item.cantidad_pedida}
      </td>

      <td className="p-4">
        <BarraTiempoItem
          fechaCreacion={item.fecha_creacion}
          fechaEntrega={item.fecha_entrega}
          diasMeta={item.dias_meta}
          entregado={entregado}
        />
      </td>

      <td className="p-4 text-center">
        {entregado ? (
          <div className="inline-flex flex-col items-center">
            <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-xs font-bold bg-emerald-50 text-emerald-700 border border-emerald-200">
              <CheckCircle2 size={12} /> Entregado
            </span>
            {item.fecha_entrega && (
              <span className="text-[10px] text-gray-400 mt-0.5">
                {new Date(item.fecha_entrega).toLocaleDateString('es-PE')}
              </span>
            )}
          </div>
        ) : (
          <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-xs font-bold bg-amber-50 text-amber-700 border border-amber-200">
            <Clock size={12} /> Pendiente
          </span>
        )}
      </td>

      <td className="p-4 text-right">
        {item.estado_compra === 'pendiente' ? (
          <button
            type="button"
            disabled={cargando}
            onClick={handleToggle}
            className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-bold transition-colors disabled:opacity-50 ${
              entregado
                ? 'bg-white border border-gray-200 text-gray-600 hover:bg-gray-100'
                : 'bg-blue-600 hover:bg-blue-700 text-white shadow-xs'
            }`}
          >
            {entregado ? (
              <>
                <RotateCcw size={12} /> Revertir
              </>
            ) : (
              <>
                <Truck size={13} /> Confirmar entrega
              </>
            )}
          </button>
        ) : (
          <span className="text-xs text-gray-400 font-medium">OT Cerrada</span>
        )}
      </td>
    </tr>
  );
};

export default FilaEntregaItem;