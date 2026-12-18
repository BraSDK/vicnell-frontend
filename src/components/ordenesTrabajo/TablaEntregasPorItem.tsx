import React from 'react';
import FilaEntregaItem from './FilaEntregaItem';

interface Props {
  ordenes: any[];
  onActualizarEntregaDetalle: (
    detalleId: number,
    nuevoEstado: 'pendiente' | 'entregado'
  ) => Promise<void>;
}

const TablaEntregasPorItem: React.FC<Props> = ({
  ordenes,
  onActualizarEntregaDetalle,
}) => {
  const itemsProyecto = ordenes.flatMap((ot) =>
    (ot.detalles || []).map((detalle: any) => ({
      ...detalle,
      codigo_ot: ot.codigo_ot,
      estado_compra: ot.estado_compra,
      proveedor_nombre: ot.proveedor?.razon_social || 'Sin proveedor',
      dias_meta: ot.proveedor?.dias_promedio_entrega || 5,
      fecha_creacion: ot.created_at,
    }))
  );

  if (itemsProyecto.length === 0) return null;

  const recibidosCount = itemsProyecto.filter(
    (i) => i.estado_entrega === 'entregado'
  ).length;

  return (
    <div className="bg-white rounded-2xl shadow-sm border border-gray-200 overflow-hidden">
      <div className="p-5 border-b border-gray-100 bg-gray-50/50 flex justify-between items-center">
        <div>
          <h3 className="font-bold text-gray-800">
            Control de Entrega por Material, Servicio y Máquina
          </h3>
          <p className="text-xs text-gray-500 mt-0.5">
            Seguimiento individual de plazos y recepción por cada ítem cotizado
          </p>
        </div>
        <span className="text-xs font-bold bg-blue-50 text-blue-700 px-3 py-1 rounded-full">
          {recibidosCount} de {itemsProyecto.length} recibidos
        </span>
      </div>

      <div className="overflow-x-auto">
        <table className="w-full text-left border-collapse">
          <thead>
            <tr className="bg-gray-50/50 border-b border-gray-100 text-xs font-bold uppercase text-gray-500 tracking-wider">
              <th className="p-4">Tipo</th>
              <th className="p-4">Ítem / Descripción</th>
              <th className="p-4">Proveedor (OT)</th>
              <th className="p-4 text-center">Cant.</th>
              <th className="p-4 w-52">Tiempo de Entrega</th>
              <th className="p-4 text-center">Estado</th>
              <th className="p-4 text-right">Confirmación</th>
            </tr>
          </thead>
          <tbody className="text-sm divide-y divide-gray-50">
            {itemsProyecto.map((item) => (
              <FilaEntregaItem
                key={item.id}
                item={item}
                onActualizarEntregaDetalle={onActualizarEntregaDetalle}
              />
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default TablaEntregasPorItem;