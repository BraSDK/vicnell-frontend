import React from 'react';
import { Edit2, Trash2 } from 'lucide-react';
import type { Maquina } from '../../types/maquina';

interface Props {
  maquinas: Maquina[];
  loading: boolean;
  onEditar: (maquina: Maquina) => void;
  onEliminar: (id: number) => void;
}

const TablaMaquinas: React.FC<Props> = ({ maquinas, loading, onEditar, onEliminar }) => {
  if (loading) {
    return (
      <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-12 text-center text-gray-500 animate-pulse">
        Cargando directorio de clientes...
      </div>
    );
  }

  if (maquinas.length === 0) {
    return (
      <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-12 text-center">
        <div className="w-12 h-12 rounded-full bg-blue-50 text-blue-600 flex items-center justify-center mx-auto mb-3">
            <svg className="w-5 h-5 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10.325 4.317c.426-1.756 2.924-1.756 3.35 0a1.724 1.724 0 002.573 1.066c1.543-.94 3.31.826 2.37 2.37a1.724 1.724 0 001.065 2.572c1.756.426 1.756 2.924 0 3.35a1.724 1.724 0 00-1.066 2.573c.94 1.543-.826 3.31-2.37 2.37a1.724 1.724 0 00-2.572 1.065c-.426 1.756-2.924 1.756-3.35 0a1.724 1.724 0 00-2.573-1.066c-1.543.94-3.31-.826-2.37-2.37a1.724 1.724 0 00-1.065-2.572c-1.756-.426-1.756-2.924 0-3.35a1.724 1.724 0 001.066-2.573c-.94-1.543.826-3.31 2.37-2.37.996.608 2.296.07 2.572-1.065z" /><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
            </svg>
        </div>
        <h3 className="text-base font-semibold text-gray-800">No hay maquinas registrados</h3>
        <p className="text-sm text-gray-500 mt-1">Utiliza el botón superior para registrar la primera maquina.</p>
      </div>
    );
  }

  return (
    <div className="bg-white rounded-xl shadow-sm border border-gray-200 overflow-hidden">
      <div className="overflow-x-auto">
        <table className="w-full text-left text-sm whitespace-nowrap">
          <thead className="bg-gray-50 border-b border-gray-200 text-gray-600">
            <tr>
              <th className="px-6 py-4 font-semibold">Máquina</th>
              <th className="px-6 py-4 font-semibold">Proveedor</th>
              <th className="px-6 py-4 font-semibold text-center">F. Máximo (cm)</th>
              <th className="px-6 py-4 font-semibold text-right">Costo Millar</th>
              <th className="px-6 py-4 font-semibold text-center">Placas</th>
              <th className="px-6 py-4 font-semibold text-center w-24">Acciones</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-gray-100">
            {maquinas.map((maq) => (
              <tr key={maq.id} className="hover:bg-gray-50/50 transition">
                <td className="px-6 py-4 font-medium text-gray-900">{maq.nombre}</td>
                <td className="px-6 py-4 text-gray-600">{maq.proveedor?.razon_social || 'N/A'}</td>
                <td className="px-6 py-4 text-gray-600 text-center font-mono bg-gray-50/50">
                  {maq.formato_max_ancho} x {maq.formato_max_alto}
                </td>
                <td className="px-6 py-4 text-gray-900 font-medium text-right">S/. {Number(maq.costo_por_millar).toFixed(2)}</td>
                <td className="px-6 py-4 text-center">
                  {maq.requiere_placas 
                    ? <span className="px-2.5 py-1 rounded-full text-[10px] font-bold bg-blue-100 text-blue-700">Sí (S/. {Number(maq.costo_por_placa).toFixed(2)})</span>
                    : <span className="px-2.5 py-1 rounded-full text-[10px] font-bold bg-gray-100 text-gray-600">No</span>
                  }
                </td>
                <td className="px-6 py-4">
                  <div className="flex items-center justify-center gap-2">
                    <button onClick={() => onEditar(maq)} className="p-1.5 text-gray-400 hover:text-blue-600 bg-white border border-gray-200 rounded-lg shadow-sm hover:border-blue-200"><Edit2 size={14} /></button>
                    <button onClick={() => maq.id && onEliminar(maq.id)} className="p-1.5 text-gray-400 hover:text-red-600 bg-white border border-gray-200 rounded-lg shadow-sm hover:border-red-200"><Trash2 size={14} /></button>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};
export default TablaMaquinas;