import React from 'react';
import { Trash2, Box, Settings } from 'lucide-react';
import type { CotizacionDetallePolimorfico } from '../../types/cotizacion';

interface Props {
  detalles: CotizacionDetallePolimorfico[];
  eliminarDetalle: (index: number) => void;
}

const TablaDetallesCotizacion: React.FC<Props> = ({ detalles, eliminarDetalle }) => {
  if (detalles.length === 0) {
    return (
      <div className="bg-white rounded-xl shadow-sm border border-dashed border-gray-300 p-10 flex flex-col items-center justify-center text-center">
        <div className="w-12 h-12 bg-gray-50 rounded-full flex items-center justify-center mb-3">
          <svg className="w-6 h-6 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M3 3h2l.4 2M7 13h10l4-8H5.4M7 13L5.4 5M7 13l-2.293 2.293c-.63.63-.184 1.707.707 1.707H17m0 0a2 2 0 100 4 2 2 0 000-4zm-8 2a2 2 0 11-4 0 2 2 0 014 0z" />
          </svg>
        </div>
        <h4 className="text-sm font-bold text-gray-700">Tu cotización está vacía</h4>
        <p className="text-xs text-gray-500 mt-1 max-w-xs">
          Agrega materiales y servicios desde el panel superior para comenzar a calcular los márgenes.
        </p>
      </div>
    );
  }

  return (
    <div className="bg-white rounded-xl shadow-sm border border-gray-200 overflow-hidden">
      <div className="p-4 border-b border-gray-100 bg-gray-50/50 flex justify-between items-center">
        <h3 className="text-sm font-bold text-gray-800 flex items-center gap-2">
          <svg className="w-4 h-4 text-blue-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2" />
          </svg>
          Detalle de Costos Directos
        </h3>
        <span className="bg-blue-100 text-blue-700 text-xs font-bold px-2.5 py-1 rounded-full">
          {detalles.length} ítem(s)
        </span>
      </div>

      <div className="overflow-x-auto">
        <table className="w-full text-left border-collapse">
          <thead>
            <tr className="bg-white border-b border-gray-100 text-[11px] font-bold uppercase text-gray-400 tracking-wider">
              <th className="p-3 pl-4">Tipo</th>
              <th className="p-3">Descripción del Ítem</th>
              <th className="p-3 text-center">Cant.</th>
              <th className="p-3 text-right">C. Unit</th>
              <th className="p-3 text-right">Subtotal</th>
              <th className="p-3 text-center w-16"></th>
            </tr>
          </thead>
          <tbody className="text-sm divide-y divide-gray-50">
            {detalles.map((detalle, index) => (
              <tr key={`${detalle.unique_id}-${index}`} className="hover:bg-gray-50/50 transition-colors group">
                <td className="p-3 pl-4">
                  {detalle.tipo_item === 'medida_material' ? (
                    <span className="inline-flex items-center gap-1 px-2 py-1 rounded-md text-[10px] font-bold bg-emerald-50 text-emerald-600 border border-emerald-100">
                      <Box size={10} /> MAT
                    </span>
                  ) : (
                    <span className="inline-flex items-center gap-1 px-2 py-1 rounded-md text-[10px] font-bold bg-purple-50 text-purple-600 border border-purple-100">
                      <Settings size={10} /> SRV
                    </span>
                  )}
                </td>
                <td className="p-3 font-medium text-gray-800">{detalle.nombre_item}</td>
                <td className="p-3 text-center font-mono text-gray-600 bg-gray-50/30">{detalle.cantidad}</td>
                <td className="p-3 text-right font-mono text-gray-500">
                  {Number(detalle.costo_unitario).toFixed(2)}
                </td>
                <td className="p-3 text-right font-mono font-bold text-gray-900">
                  {Number(detalle.subtotal_costo).toFixed(2)}
                </td>
                <td className="p-3 text-center pr-4">
                  <button
                    onClick={() => eliminarDetalle(index)}
                    className="p-1.5 text-gray-400 hover:text-red-500 hover:bg-red-50 rounded-lg transition-colors opacity-0 group-hover:opacity-100 focus:opacity-100"
                    title="Quitar ítem"
                  >
                    <Trash2 size={16} />
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default TablaDetallesCotizacion;