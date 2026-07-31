import React from 'react';
import { Pencil, Trash2, Box } from 'lucide-react';
import type { Material } from '../../types/materiales';

interface Props {
  materiales: Material[];
  loading: boolean;
  onEditar: (material: Material) => void;
  onEliminar: (id: number) => void;
}

const TablaMateriales: React.FC<Props> = ({ materiales, loading, onEditar, onEliminar }) => {
  if (loading) {
    return (
      <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-12 text-center text-gray-500 animate-pulse">
        Cargando materiales base...
      </div>
    );
  }

  if (!Array.isArray(materiales) || materiales.length === 0) {
    return (
      <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-12 text-center">
        <div className="w-12 h-12 rounded-full bg-blue-50 text-blue-600 flex items-center justify-center mx-auto mb-3">
          <Box size={24} />
        </div>
        <h3 className="text-base font-semibold text-gray-800">No hay materiales</h3>
        <p className="text-sm text-gray-500 mt-1">Registra tu primer material base (Ej: Papel Couche 300g).</p>
      </div>
    );
  }

  return (
    <div className="bg-white rounded-xl shadow-sm border border-gray-200 overflow-hidden">
      <div className="overflow-x-auto">
        <table className="w-full text-left border-collapse">
          <thead>
            <tr className="bg-gray-50 border-b border-gray-200 text-xs font-semibold uppercase text-gray-500 tracking-wider">
              <th className="p-4 w-16 text-center">ID</th>
              <th className="p-4">Material Base</th>
              <th className="p-4">Categoría (Tipo)</th>
              <th className="p-4 text-center w-32">Acciones</th>
            </tr>
          </thead>
          <tbody className="text-sm divide-y divide-gray-100">
            {materiales.map((mat) => (
              <tr key={mat.id} className="table-row transition hover:bg-gray-50">
                <td className="p-4 text-center text-gray-500 font-mono text-xs">{mat.id}</td>
                <td className="p-4 font-semibold text-gray-900">{mat.nombre}</td>
                <td className="p-4 text-gray-600">
                  <span className="inline-flex px-2.5 py-1 rounded-md text-xs font-medium bg-slate-100 text-slate-700">
                    {mat.tipo?.nombre || 'Sin Categoría'}
                  </span>
                </td>
                <td className="p-4 flex justify-center gap-2">
                  <button 
                    onClick={() => onEditar(mat)}
                    className="p-1.5 text-blue-600 hover:bg-blue-100 rounded transition"
                    title="Editar"
                  >
                    <Pencil size={16} />
                  </button>
                  <button 
                    onClick={() => mat.id && onEliminar(mat.id)}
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

export default TablaMateriales;