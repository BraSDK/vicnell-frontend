import React from 'react';
import type { CotizacionDetalle } from '../../types/cotizacion';

interface Props {
  detalles: CotizacionDetalle[];
  eliminarDetalle: (index: number) => void;
}

const TablaDetallesCotizacion: React.FC<Props> = ({ detalles, eliminarDetalle }) => {
  if (detalles.length === 0) {
    return (
      <div className="bg-gray-50 border border-dashed border-gray-300 rounded-xl p-8 text-center text-gray-500">
        <p className="text-sm">No hay ítems agregados a la cotización.</p>
        <p className="text-xs mt-1">Selecciona un material o servicio de la lista superior.</p>
      </div>
    );
  }

  return (
    <div className="mt-6 border border-gray-100 rounded-lg overflow-hidden">
      <table className="w-full text-left border-collapse">
        <thead>
          <tr className="bg-gray-50 border-b border-gray-200 text-xs font-bold uppercase text-gray-400 tracking-wider">
            <th className="p-3">Ítem / Recurso</th>
            <th className="p-3 text-right">Costo Unit. (Prov)</th>
            <th className="p-3 text-center">Cantidad</th>
            <th className="p-3 text-right">Subtotal Costo</th>
            <th className="p-3 text-center">Acciones</th>
          </tr>
        </thead>
        <tbody className="text-sm divide-y divide-gray-100">
          {detalles.length === 0 ? (
            <tr>
              <td colSpan={5} className="p-6 text-center text-gray-400 bg-gray-50/50">
                El carrito de cotización está vacío. Agrega materiales arriba.
              </td>
            </tr>
          ) : (
            detalles.map((d, index) => (
              <tr key={index} className="hover:bg-gray-50/80 transition">
                <td className="p-3 font-medium text-gray-800">{d.nombre_item}</td>
                <td className="p-3 text-right text-gray-600">S/. {Number(d.costo_unitario).toFixed(2)}</td>
                <td className="p-3 text-center font-semibold text-gray-700">{d.cantidad}</td>
                <td className="p-3 text-right font-bold text-gray-900">S/. {Number(d.subtotal_costo).toFixed(2)}</td>
                <td className="p-3 text-center">
                  <button 
                    type="button"
                    onClick={() => eliminarDetalle(index)} 
                    className="text-red-500 hover:text-red-700 font-medium px-2 py-1 rounded transition"
                  >
                    Quitar
                  </button>
                </td>
              </tr>
            ))
          )}
        </tbody>
      </table>
    </div>
  );
};

export default TablaDetallesCotizacion;