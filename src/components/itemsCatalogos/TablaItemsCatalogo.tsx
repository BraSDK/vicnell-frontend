import React from 'react';
import type { ItemCatalogo } from '../../types/itemCatalogo';

interface Props {
  items: ItemCatalogo[];
  loading: boolean;
  onEditar: (item: ItemCatalogo) => void;
  onVerHistorial: (id: number) => void;
}

const TablaItemsCatalogo: React.FC<Props> = ({ items, loading, onEditar, onVerHistorial }) => {
  if (loading) {
    return (
      <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-12 text-center text-gray-500 animate-pulse">
        Sincronizando maestro de materiales y servicios...
      </div>
    );
  }

  if (!Array.isArray(items) || items.length === 0) {
    return (
      <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-12 text-center">
        <div className="w-12 h-12 rounded-full bg-blue-50 text-blue-600 flex items-center justify-center mx-auto mb-3">
          <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 11H5m14 0a2 2 0 012 2v6a2 2 0 01-2 2H5a2 2 0 01-2-2v-6a2 2 0 012-2m14 0V9a2 2 0 00-2-2M5 11V9a2 2 0 012-2m0 0V5a2 2 0 012-2h6a2 2 0 012 2v2M7 7h10" />
          </svg>
        </div>
        <h3 className="text-base font-semibold text-gray-800">Catálogo vacío</h3>
        <p className="text-sm text-gray-500 mt-1">Utiliza el botón superior para registrar el primer insumo o servicio de maquila.</p>
      </div>
    );
  }

  return (
    <div className="bg-white rounded-xl shadow-sm border border-gray-200 overflow-hidden">
      <div className="overflow-x-auto">
        <table className="w-full text-left border-collapse">
          <thead>
            <tr className="bg-gray-50 border-b border-gray-200 text-xs font-semibold uppercase text-gray-500 tracking-wider">
              <th className="p-4">Elemento</th>
              <th className="p-4">Tipo</th>
              <th className="p-4">Proveedor Asignado</th>
              <th className="p-4">U. Medida</th>
              <th className="p-4 text-right">Costo Base (S/.)</th>
            </tr>
          </thead>
          <tbody className="text-sm divide-y divide-gray-100">
            {items.map((item) => (
              <tr key={item.id} className="table-row transition">
                <td className="p-4 font-semibold text-gray-900">{item.nombre}</td>
                <td className="p-4">
                  <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-semibold capitalize ${
                    item.tipo === 'material' 
                      ? 'bg-blue-50 text-blue-700 border border-blue-200/60' 
                      : 'bg-purple-50 text-purple-700 border border-purple-200/60'
                  }`}>
                    {item.tipo}
                  </span>
                </td>
                <td className="p-4 text-gray-600 font-medium">
                  {item.proveedor?.razon_social ?? <span className="text-gray-400 italic">No asignado</span>}
                </td>
                <td className="p-4 text-gray-600">{item.unidad_medida}</td>
                <td className="p-4 font-mono font-bold text-gray-900 text-right">
                  S/. {Number(item.costo_base).toFixed(2)}
                </td>
                {/* BOTONES DE ACCIÓN CONECTADOS A LAS PROPS */}
                <td className="p-4 flex justify-center gap-2">
                  <button 
                    onClick={() => onEditar(item)}
                    className="p-1.5 text-blue-600 hover:bg-blue-100 rounded transition"
                    title="Editar Ítem"
                  >
                    <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15.232 5.232l3.536 3.536m-2.036-5.036a2.5 2.5 0 113.536 3.536L6.5 21.036H3v-3.572L16.732 3.732z" />
                    </svg>
                  </button>
                  <button 
                    onClick={() => item.id && onVerHistorial(item.id)}
                    className="p-1.5 text-slate-500 hover:bg-slate-200 rounded transition"
                    title="Ver Historial de Precios"
                  >
                    <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
                    </svg>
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

export default TablaItemsCatalogo;