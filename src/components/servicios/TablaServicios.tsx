import React from 'react';
import { Pencil, Trash2, Settings } from 'lucide-react';
import type { Servicio } from '../../types/servicio';

interface Props {
  servicios: Servicio[];
  loading: boolean;
  onEditar: (servicio: Servicio) => void;
  onEliminar: (id: number) => void;
}

const TablaServicios: React.FC<Props> = ({ servicios, loading, onEditar, onEliminar }) => {
  if (loading) {
    return (
      <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-12 text-center text-gray-500 animate-pulse">
        Cargando servicios de terceros...
      </div>
    );
  }

  if (!Array.isArray(servicios) || servicios.length === 0) {
    return (
      <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-12 text-center">
        <div className="w-12 h-12 rounded-full bg-blue-50 text-blue-600 flex items-center justify-center mx-auto mb-3">
          <Settings size={24} />
        </div>
        <h3 className="text-base font-semibold text-gray-800">No hay servicios registrados</h3>
        <p className="text-sm text-gray-500 mt-1">Registra servicios como Plastificado, Troquelado, Empastado, etc.</p>
      </div>
    );
  }

  return (
    <div className="bg-white rounded-xl shadow-sm border border-gray-200 overflow-hidden">
      <div className="overflow-x-auto">
        <table className="w-full text-left border-collapse">
          <thead>
            <tr className="bg-gray-50 border-b border-gray-200 text-xs font-semibold uppercase text-gray-500 tracking-wider">
              <th className="p-4">Servicio</th>
              <th className="p-4">Proveedor</th>
              <th className="p-4">Unidad Medida</th>
              <th className="p-4 text-right">Costo Base (S/.)</th>
              <th className="p-4 text-center">Acciones</th>
            </tr>
          </thead>
          <tbody className="text-sm divide-y divide-gray-100">
            {servicios.map((servicio) => (
              <tr key={servicio.id} className="table-row transition hover:bg-gray-50">
                <td className="p-4 font-semibold text-gray-900">{servicio.nombre}</td>
                <td className="p-4 text-gray-600">{servicio.proveedor?.razon_social}</td>
                <td className="p-4 text-gray-500">{servicio.unidad_medida}</td>
                <td className="p-4 font-mono font-bold text-gray-900 text-right">
                  {Number(servicio.costo_base).toFixed(2)}
                </td>
                <td className="p-4 flex justify-center gap-2">
                  <button 
                    onClick={() => onEditar(servicio)}
                    className="p-1.5 text-blue-600 hover:bg-blue-100 rounded transition"
                    title="Editar"
                  >
                    <Pencil size={16} />
                  </button>
                  <button 
                    onClick={() => servicio.id && onEliminar(servicio.id)}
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

export default TablaServicios;