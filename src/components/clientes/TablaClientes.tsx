import React from 'react';
import { Pencil, Trash2, Users } from 'lucide-react';
import type { Cliente } from '../../types/cliente';

interface Props {
  clientes: Cliente[];
  loading: boolean;
  onEditar: (cliente: Cliente) => void;
  onEliminar: (id: number) => void;
}

const TablaClientes: React.FC<Props> = ({ clientes, loading, onEditar, onEliminar }) => {
  if (loading) {
    return (
      <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-12 text-center text-gray-500 animate-pulse">
        Cargando directorio de clientes...
      </div>
    );
  }

  if (clientes.length === 0) {
    return (
      <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-12 text-center">
        <div className="w-12 h-12 rounded-full bg-blue-50 text-blue-600 flex items-center justify-center mx-auto mb-3">
          <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z" />
          </svg>
        </div>
        <h3 className="text-base font-semibold text-gray-800">No hay clientes registrados</h3>
        <p className="text-sm text-gray-500 mt-1">Utiliza el botón superior para registrar la primera empresa.</p>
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
              <th className="p-4">Contacto</th>
              <th className="p-4">Correo</th>
              <th className="p-4">Teléfono</th>
              <th className="p-4">Dirección</th>
              <th className="p-4 text-center">Acciones</th>
            </tr>
          </thead>
          <tbody className="text-sm divide-y divide-gray-100">
            {clientes.map((cliente) => (
              <tr key={cliente.id} className="table-row transition">
                <td className="p-4 font-semibold text-gray-900">{cliente.razon_social}</td>
                <td className="p-4 font-mono text-gray-600 text-xs">{cliente.ruc}</td>
                <td className="p-4 text-gray-600">
                  <div className="flex items-center gap-2">
                    <Users size={16} className="text-gray-400 shrink-0" />
                    <span>{cliente.nombre_contacto || '—'}</span>
                  </div>
                </td>
                <td className="p-4 text-gray-600">{cliente.correo || '—'}</td>
                <td className="p-4 text-gray-600">{cliente.telefono || '—'}</td>
                <td className="p-4 text-gray-500 max-w-xs truncate">{cliente.direccion || '—'}</td>

                {/* Botones con Lucide React */}
                <td className="p-4 flex justify-center gap-2">
                  <button 
                    onClick={() => onEditar(cliente)}
                    className="p-1.5 text-blue-600 hover:bg-blue-100 rounded transition" 
                    title="Editar Cliente"
                  >
                    <Pencil size={16} />
                  </button>
                  <button 
                    onClick={() => cliente.id && onEliminar(cliente.id)}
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

export default TablaClientes;