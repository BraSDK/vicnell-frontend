import React from 'react';
import { Building2, Pencil, Trash2 } from 'lucide-react';

interface Props {
  proveedores: any[];
  loading: boolean;
  onEditar: (proveedor: any) => void;
  onEliminar: (id: number) => void;
}

const TablaProveedores: React.FC<Props> = ({ proveedores, loading, onEditar, onEliminar }) => {
  if (loading) {
    return (
      <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-12 text-center text-gray-500 animate-pulse">
        Sincronizando directorio de proveedores y costos...
      </div>
    );
  }

  // 2. Estado Vacío (Mantiene tu diseño exacto con icono Lucide)
  if (!Array.isArray(proveedores) || proveedores.length === 0) {
    return (
      <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-12 text-center">
        <div className="w-12 h-12 rounded-full bg-blue-50 text-blue-600 flex items-center justify-center mx-auto mb-3">
          <Building2 size={24} />
        </div>
        <h3 className="text-base font-semibold text-gray-800">Directorio vacío</h3>
        <p className="text-sm text-gray-500 mt-1">
          Regístralos para poder vincular costos en el Maestro de Ítems.
        </p>
      </div>
    );
  }

  return (
    <div className="bg-white rounded-xl shadow-sm border border-gray-200 overflow-hidden">
      <div className="overflow-x-auto">
        <table className="w-full text-left border-collapse">
          <thead>
            <tr className="bg-gray-50 border-b border-gray-200 text-xs font-semibold uppercase text-gray-500 tracking-wider">
              <th className="p-4">Razón Social</th>
              <th className="p-4">RUC</th>
              <th className="p-4">Contacto Comercial</th>
              <th className="p-4">Correo</th>
              <th className="p-4">Teléfono</th>
              <th className="p-4 text-center">Días Entrega</th>
              <th className="p-4 text-center">Acciones</th> {/* <--- NUEVA COLUMNA */}
            </tr>
          </thead>
          <tbody className="text-sm divide-y divide-gray-100">
            {proveedores.map((prov) => (
              <tr key={prov.id} className="table-row transition hover:bg-gray-50">
                <td className="p-4 font-semibold text-gray-900">{prov.razon_social}</td>
                <td className="p-4 font-mono text-gray-600 text-xs">{prov.ruc}</td>
                <td className="p-4 text-gray-600 font-medium">{prov.nombre_contacto || '—'}</td>
                <td className="p-4 text-gray-600">{prov.correo || '—'}</td>
                <td className="p-4 text-gray-600 font-mono text-xs">{prov.telefono || '—'}</td>
                <td className="p-4 text-center font-bold text-blue-700 font-mono">
                  {prov.dias_promedio_entrega ? `${prov.dias_promedio_entrega} días` : '—'}
                </td>
                
                {/* Botones con Lucide React */}
                <td className="p-4 flex justify-center gap-2">
                  <button 
                    onClick={() => onEditar(prov)}
                    className="p-1.5 text-blue-600 hover:bg-blue-100 rounded transition" 
                    title="Editar Cliente"
                  >
                    <Pencil size={16} />
                  </button>
                  <button 
                    onClick={() => onEliminar(prov.id)}
                    className="p-1.5 text-red-500 hover:bg-red-100 rounded transition" 
                    title="Eliminar Cliente"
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

export default TablaProveedores;