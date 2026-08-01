import React from 'react';
import { Pencil, Trash2, Ruler } from 'lucide-react';
import type { MedidaMaterial } from '../../types/materiales';

interface Props {
  medidas: MedidaMaterial[];
  loading: boolean;
  onEditar: (medida: MedidaMaterial) => void;
  onEliminar: (id: number) => void;
}

const TablaMedidas: React.FC<Props> = ({ medidas, loading, onEditar, onEliminar }) => {
  if (loading) {
    return (
      <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-12 text-center text-gray-500 animate-pulse">
        Cargando medidas y costos...
      </div>
    );
  }

  if (!Array.isArray(medidas) || medidas.length === 0) {
    return (
      <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-12 text-center">
        <div className="w-12 h-12 rounded-full bg-blue-50 text-blue-600 flex items-center justify-center mx-auto mb-3">
          <Ruler size={24} />
        </div>
        <h3 className="text-base font-semibold text-gray-800">No hay medidas registradas</h3>
        <p className="text-sm text-gray-500 mt-1">Registra las dimensiones, unidad y costo base de un material.</p>
      </div>
    );
  }

  return (
    <div className="bg-white rounded-xl shadow-sm border border-gray-200 overflow-hidden">
      <div className="overflow-x-auto">
        <table className="w-full text-left border-collapse">
          <thead>
            <tr className="bg-gray-50 border-b border-gray-200 text-xs font-semibold uppercase text-gray-500 tracking-wider">
              <th className="p-4">Material</th>
              <th className="p-4">Proveedor</th>
              <th className="p-4">Medida / Unidad</th>
              <th className="p-4 text-right">Costo Base (S/.)</th>
              <th className="p-4 text-center">Acciones</th>
            </tr>
          </thead>
          <tbody className="text-sm divide-y divide-gray-100">
            {medidas.map((medida) => (
              <tr key={medida.id} className="table-row transition hover:bg-gray-50">
                <td className="p-4">
                  <p className="font-semibold text-gray-900">{medida.material?.nombre}</p>
                  <p className="text-xs text-gray-500">{medida.material?.tipo?.nombre}</p>
                </td>
                <td className="p-4 text-gray-600">{medida.proveedor?.razon_social}</td>
                <td className="p-4">
                  <span className="font-medium text-gray-800">{medida.dimensiones}</span>
                  <span className="text-gray-500 ml-1">({medida.unidad_medida})</span>
                </td>
                <td className="p-4 font-mono font-bold text-gray-900 text-right">
                  {Number(medida.costo_base).toFixed(2)}
                </td>
                <td className="p-4 flex justify-center gap-2 mt-2">
                  <button 
                    onClick={() => onEditar(medida)}
                    className="p-1.5 text-blue-600 hover:bg-blue-100 rounded transition"
                    title="Editar"
                  >
                    <Pencil size={16} />
                  </button>
                  <button 
                    onClick={() => medida.id && onEliminar(medida.id)}
                    className="p-1.5 text-red-500 hover:bg-red-100 rounded transition"
                    title="Eliminar"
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

export default TablaMedidas;